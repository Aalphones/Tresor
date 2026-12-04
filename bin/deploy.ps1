$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
$root = Split-Path $PSScriptRoot
Set-Location -LiteralPath $root
$config = @{}
foreach ($line in [IO.File]::ReadAllLines("$root/deploy.env")) {
    if ($line -match '^([A-Z_]+)=(.*)$') { $config[$matches[1]] = $matches[2] }
}
foreach ($key in 'WINSCP_DLL','SFTP_HOST','SFTP_USER','SFTP_PASSWORD','SFTP_HOSTKEY') {
    if (!$config[$key]) { throw "Fehlender Eintrag $key" }
}
if ($config.SFTP_HOSTKEY -match '[*?;]') { throw 'Ein einzelner gepruefter Hostschluessel ist erforderlich.' }
$files = @(git ls-files -- app web)
if ($LASTEXITCODE -ne 0 -or $files -notcontains 'app/.htaccess' -or $files -notcontains 'web/index.php') { throw 'Dateiliste unvollstaendig.' }
foreach ($file in $files) {
    if ($file -match '/(?:\.env(?:\.|$)|storage/)' ) { throw 'Private Datei im Git-Index.' }
    if ($file.EndsWith('.php')) {
        & php -l $file
        if ($LASTEXITCODE) { throw 'PHP-Syntaxfehler.' }
    }
}
$envFile = "$root/app/.env"
$tokenLines = @([IO.File]::ReadAllLines($envFile) | Where-Object { $_ -match '^TRESOR_DEPLOY_TOKEN="[a-zA-Z0-9]+"$' })
if ($tokenLines.Count -ne 1) { throw 'Deployment-Token in app/.env pruefen.' }
$token = $tokenLines[0].Split('"')[1]
Add-Type -Path $config.WINSCP_DLL
Add-Type -AssemblyName System.Net.Http
$handler = New-Object Net.Http.HttpClientHandler
$handler.AllowAutoRedirect = $false
$http = [Net.Http.HttpClient]::new($handler)
$http.BaseAddress = [uri]'https://quantum-canvas.de'
function Read-Page($path, $status, $method = 'GET') {
    $response = $null
    $request = [Net.Http.HttpRequestMessage]::new([Net.Http.HttpMethod]::new($method),$path)
    if ($method -eq 'POST') { $request.Headers.Authorization = [Net.Http.Headers.AuthenticationHeaderValue]::new('Bearer',$token) }
    try {
        $response = $http.SendAsync($request).GetAwaiter().GetResult()
        if ([int]$response.StatusCode -ne $status) { throw "Unerwarteter HTTP-Status bei $path ($([int]$response.StatusCode))." }
        return $response.Content.ReadAsStringAsync().GetAwaiter().GetResult()
    } finally { $request.Dispose(); if ($response) { $response.Dispose() } }
}
$options = New-Object WinSCP.SessionOptions
$options.Protocol = [WinSCP.Protocol]::Sftp
$options.HostName = $config.SFTP_HOST
$options.UserName = $config.SFTP_USER
$options.Password = $config.SFTP_PASSWORD
$options.SshHostKeyFingerprint = $config.SFTP_HOSTKEY
$session = New-Object WinSCP.Session
$maintenanceInstalled = $false
try {
    $before = @{}
    foreach ($path in '/','/garage/','/card/','/scanner/capture') { $before[$path] = Read-Page $path 200 }
    $session.Open($options)
    foreach ($dir in '/tresor-app','/tresor') {
        if (!$session.FileExists($dir)) { $session.CreateDirectory($dir) }
    }
    function Send-File($file,$remote) { $session.PutFiles("$root/$file",$remote).Check() }
    Send-File 'bin/deploy-maintenance.htaccess' '/tresor/.htaccess'
    $maintenanceInstalled = $true
    Send-File 'app/.htaccess' '/tresor-app/.htaccess'
    Send-File 'app/access-check.txt' '/tresor-app/access-check.txt'
    $null = Read-Page '/tresor-app/access-check.txt' 403
    foreach ($file in $files) {
        if ($file -eq 'web/.htaccess') { continue }
        $remote = $file -replace '^app/','/tresor-app/' -replace '^web/','/tresor/'
        $dir = ''
        foreach ($part in $remote.Trim('/').Split('/')[0..($remote.Trim('/').Split('/').Length - 2)]) {
            $dir += "/$part"
            if (!$session.FileExists($dir)) { $session.CreateDirectory($dir) }
        }
        Send-File $file $remote
    }
    Send-File 'app/.env' '/tresor-app/.env'
    foreach ($path in '.env','config.php','migrations/001_migration_history.sql') { $null = Read-Page "/tresor-app/$path" 403 }
    foreach ($route in 'deploy','health') {
        $method = 'GET'
        if ($route -eq 'deploy') { $method = 'POST' }
        if ((Read-Page "/tresor/api/$route" 200 $method | ConvertFrom-Json).status -cne 'ok') { throw "Statusfehler bei $route" }
    }
    Send-File 'web/.htaccess' '/tresor/.htaccess'
    if ((Read-Page '/tresor/' 200).Trim() -cne [IO.File]::ReadAllText("$root/web/index.html").Trim()) { throw 'Startseite weicht ab.' }
    foreach ($path in $before.Keys) {
        if ((Read-Page $path 200) -cne $before[$path]) { throw "Inhalt geaendert bei $path" }
    }
} catch {
    if ($maintenanceInstalled) { Send-File 'bin/deploy-maintenance.htaccess' '/tresor/.htaccess' }
    throw
} finally { $session.Dispose(); $http.Dispose() }
