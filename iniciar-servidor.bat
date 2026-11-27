@echo off
title Lienxo Lab - Servidor Web + Admin
cd /d "%~dp0"
echo ====================================================
echo   Iniciando Lienxo Lab (Web + Panel /admin)...
echo ====================================================
echo.
if not exist "node_modules" (
    echo Instalando dependencias por primera vez...
    call npm install
)
echo Abriendo el navegador en http://localhost:5173
echo Panel de administracion en http://localhost:5173/admin
echo.
call npm run dev:all
pause
