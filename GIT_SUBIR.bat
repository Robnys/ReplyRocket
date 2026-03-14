@echo off
echo Inicializando Git...
cd /d "%~dp0"

git init
git add .
git status
echo.
echo Archivos listos. .env NO se incluye (esta en .gitignore).
echo.
git commit -m "ReplyRocket - proyecto completo"
echo.
echo LISTO. Ahora conecta con GitHub:
echo 1. Crea un repo en github.com (nombre: replyrocket)
echo 2. Ejecuta estos comandos (sustituye TU_USUARIO por tu usuario de GitHub):
echo    git remote add origin https://github.com/TU_USUARIO/replyrocket.git
echo    git branch -M main
echo    git push -u origin main
echo.
pause
