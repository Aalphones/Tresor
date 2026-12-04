@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0bin\deploy.ps1"
exit /b %errorlevel%
