@echo off
title Shams Khan Portfolio - Backend API
echo ========================================================
echo  SHAMS KHAN - PERSONAL PORTFOLIO & DIGITAL PROJECT HUB
echo  Starting FastAPI Backend Server...
echo ========================================================
cd /d "%~dp0backend"
set PYTHONPATH=.
.\venv\Scripts\python -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
pause
