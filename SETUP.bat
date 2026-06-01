@echo off
echo ======================================
echo    Jira Clone - Setup
echo ======================================
echo.

if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

echo Installing Python dependencies...
call venv\Scripts\activate.bat
pip install -r requirements.txt

echo Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo Initializing database...
call venv\Scripts\activate.bat
python -m backend.init_db

echo.
echo ======================================
echo    DONE! Now run: START.bat
echo ======================================
echo.
pause
