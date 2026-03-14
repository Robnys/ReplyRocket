@echo off
cd /d "%~dp0"
echo Iniciando ReplyRocket...
echo.
powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1"
pause
