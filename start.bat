@echo off
cd /d "%~dp0"
if exist .env (
    for /f "tokens=1,* delims==" %%a in (.env) do set %%a=%%b
)
node server.js
pause
