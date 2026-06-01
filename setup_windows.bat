@echo off
title Jira Clone - Setup Windows
echo.
echo ==============================================
echo    Setting up Jira Clone - Windows
echo ==============================================
echo.

REM Check Python
python --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Python not found! Install Python 3.9+
    pause
    exit /b 1
)
python --version

REM Check Node.js
node --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js not found! Install Node.js LTS
    pause
    exit /b 1
)
node --version
npm --version

REM Create virtual environment
echo.
echo [1/4] Creating Python virtual environment...
if not exist "venv" (
    python -m venv venv
)
echo [OK] Virtual environment ready

REM Install Python dependencies
echo.
echo [2/4] Installing Python dependencies...
call venv\Scripts\activate.bat
pip install -r requirements.txt
echo [OK] Python dependencies installed

REM Install frontend dependencies
echo.
echo [3/4] Installing frontend dependencies...
cd frontend
call npm install
cd ..
echo [OK] Frontend dependencies installed

REM Initialize database
echo.
echo [4/4] Initializing database...
call venv\Scripts\activate.bat
python -m backend.init_db

echo.
echo ==============================================
echo    Setup complete!
echo ==============================================
echo.
echo Now you can run: startup.bat
echo.
echo Test credentials:
echo    Admin:  admin@empresa.com / admin123
echo.
pause
