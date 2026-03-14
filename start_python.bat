@echo off
cd /d "%~dp0"
python server.py
if errorlevel 1 (
    echo.
    echo Si sale error, prueba: py server.py
    echo.
    py server.py
)
pause
