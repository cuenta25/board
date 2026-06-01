@echo off
echo ==============================================
echo    Quick Setup - Jira Clone
echo ==============================================
echo.

REM Step 1: Create virtual environment if not exists
if not exist "venv" (
    echo [1/5] Creating virtual environment...
    python -m venv venv
)

REM Step 2: Activate and install Python dependencies
echo [2/5] Installing Python dependencies...
call venv\Scripts\activate.bat
pip install -r requirements.txt

REM Step 3: Install frontend dependencies
echo [3/5] Installing frontend dependencies...
cd frontend
call npm install
cd ..

REM Step 4: Initialize database
echo [4/5] Initializing database...
call venv\Scripts\activate.bat
python -m backend.init_db

REM Step 5: Done!
echo [5/5] Setup complete!
echo.
echo ==============================================
echo    Now run: startup.bat
echo ==============================================
echo.
pause
