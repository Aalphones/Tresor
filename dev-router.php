<?php

declare(strict_types=1);

const STATIC_TYPES = [
    'html' => 'text/html; charset=utf-8',
    'css' => 'text/css; charset=utf-8',
    'js' => 'text/javascript; charset=utf-8',
    'mjs' => 'text/javascript; charset=utf-8',
    'svg' => 'image/svg+xml',
    'png' => 'image/png',
    'jpg' => 'image/jpeg',
    'webp' => 'image/webp',
];

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);

if ($path === '/tresor/api' || (is_string($path) && str_starts_with($path, '/tresor/api/'))) {
    require __DIR__ . '/web/index.php';

    return true;
}

if (!is_string($path) || !str_starts_with($path, '/tresor/')) {
    http_response_code(404);

    return true;
}

$relative = rawurldecode(substr($path, strlen('/tresor/')));
if ($relative === '') {
    $relative = 'index.html';
}

// Beschränkt Dateinamen auch unter Windows auf gewöhnliche Pfadsegmente.
if (preg_match('~\A[A-Za-z0-9_-][A-Za-z0-9_.-]*(?:/[A-Za-z0-9_-][A-Za-z0-9_.-]*)*\z~', $relative) !== 1) {
    http_response_code(404);

    return true;
}

$webDir = realpath(__DIR__ . '/web');
$file = $webDir === false ? false : realpath($webDir . '/' . $relative);
$extension = strtolower(pathinfo($relative, PATHINFO_EXTENSION));

if (
    $file === false
    || !str_starts_with($file, $webDir . DIRECTORY_SEPARATOR)
    || strtolower(pathinfo($file, PATHINFO_EXTENSION)) !== $extension
    || !isset(STATIC_TYPES[$extension])
    || !is_file($file)
) {
    http_response_code(404);

    return true;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'GET' && $method !== 'HEAD') {
    header('Allow: GET, HEAD');
    http_response_code(405);

    return true;
}

header('Content-Type: ' . STATIC_TYPES[$extension]);
header('X-Content-Type-Options: nosniff');
if ($method === 'GET') {
    readfile($file);
}

return true;
