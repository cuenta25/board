@echo off
echo ==============================================
echo    TODO EN 1 - Jira Clone Setup
echo ==============================================
echo.

if not exist "venv" (
    echo PASO 1: Creando entorno virtual...
    python -m venv venv
)

echo.
echo PASO 2: Instalando dependencias Python...
call venv\Scripts\activate.bat
pip install -r requirements.txt

echo.
echo PASO 3: Instalando dependencias Frontend...
cd frontend
call npm install
cd ..

echo.
echo PASO 4: Inicializando base de datos...
call venv\Scripts\activate.bat
python -m backend.init_db

echo.
echo ==============================================
echo    ¡LISTO!
echo ==============================================
echo.
echo Ahora ejecuta: startup.bat
echo.
pause
