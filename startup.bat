@echo off
title Jira Clone - Iniciador
echo.
echo ==============================================
echo    Starting Jira Clone - Windows
echo ==============================================
echo.

set INITIAL_DIR=%CD%

REM Check if virtual environment exists
if not exist "venv\Scripts\activate.bat" (
    echo [ERROR] Virtual environment not found!
    echo.
    echo Please run setup first: setup_windows.bat
    echo.
    pause
    exit /b 1
)

REM Initialize database if needed
if not exist "jira.db" (
    echo [INFO] Initializing database...
    call venv\Scripts\activate.bat
    python -m backend.init_db
)

REM Kill existing processes
echo [INFO] Cleaning up old processes...
taskkill /F /IM python.exe 2>nul
taskkill /F /IM node.exe 2>nul
timeout /t 1 /nobreak >nul

REM Start Backend
echo [OK] Starting Backend FastAPI...
start "Jira Backend" cmd /k "title Jira Backend && cd /d %INITIAL_DIR% && venv\Scripts\activate && uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload"

REM Wait for backend to start
echo [INFO] Waiting for backend...
timeout /t 4 /nobreak >nul

REM Start Frontend
echo [OK] Starting Frontend Vite...
cd frontend
start "Jira Frontend" cmd /k "title Jira Frontend && cd /d %INITIAL_DIR%\frontend && npm run dev -- --host 0.0.0.0"
cd ..

echo.
echo ==============================================
echo    Both services are starting!
echo ==============================================
echo.
echo Backend API:  http://localhost:8000
echo API Docs:    http://localhost:8000/docs
echo Frontend:    http://localhost:3000
echo.
echo Test credentials:
echo    Admin:  admin@empresa.com / admin123
echo.
echo Press any key to exit...
pause >nul
