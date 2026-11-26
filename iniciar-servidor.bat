@echo off
title ROYAL MOTORS - BLACK LABEL
color 0E

cd /d "%~dp0"

echo ==========================================
echo       ROYAL MOTORS - BLACK LABEL 5.6
echo ==========================================
echo.
echo Iniciando servidor Node.js...
echo.

start "" http://localhost:3000

npm start

echo.
echo El servidor se ha detenido.
pause