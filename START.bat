@echo off
echo Starting Jira Clone...
echo.

echo Starting BACKEND...
start "Backend" cmd /k "venv\Scripts\activate && uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload"

timeout /t 3 /nobreak >nul

echo Starting FRONTEND...
cd frontend
start "Frontend" cmd /k "npm run dev -- --host 0.0.0.0"
cd ..

echo.
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
pause
