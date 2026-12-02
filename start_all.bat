@echo off
title Shams Khan Portfolio - Launch All
echo ========================================================
echo  SHAMS KHAN - PERSONAL PORTFOLIO & DIGITAL PROJECT HUB
echo  Launching Backend (Port 8000) and Frontend (Port 5173)...
echo ========================================================
start "Shams Khan - Backend API" cmd /k "run_backend.bat"
timeout /t 2 /nobreak >nul
start "Shams Khan - Frontend UI" cmd /k "run_frontend.bat"
echo.
echo Both servers are launching!
echo Frontend: http://localhost:5173
echo Backend API Docs: http://127.0.0.1:8000/api/docs
echo Admin Portal: http://localhost:5173/admin/login
echo.
echo Default Admin Credentials:
echo Email:    admin@shamskhan.ai
echo Password: Admin@Shams2026!
echo.
pause
