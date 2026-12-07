@echo off
title AURUM NEWS - Servidor Local
cd /d "%~dp0"
echo ========================================================
echo   AURUM NEWS - Iniciando servidor local en puerto 3000
echo ========================================================
where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERROR] Node.js no esta instalado o no esta en el PATH.
  pause
  exit /b 1
)
if not exist "node_modules\express" (
  echo Instalando dependencias con npm install...
  call npm install
)
start "" "http://localhost:3000"
node server.js
pause