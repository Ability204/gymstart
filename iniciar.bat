@echo off
title GymStart - servidor local
cd /d "%~dp0"
echo.
echo   GymStart corriendo en  http://localhost:8080
echo   (deja esta ventana abierta; cierrala para apagar el servidor)
echo.
start "" /min cmd /c "timeout /t 2 /nobreak >nul && start "" http://localhost:8080"
python -m http.server 8080
