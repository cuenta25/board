#!/bin/bash

# Script de inicio para Jira Clone
# Levanta el backend y el frontend simultáneamente

echo "=============================================="
echo "       🚀 Iniciando Jira Clone"
echo "=============================================="
echo ""

# Verificar si el entorno virtual existe
if [ ! -d "venv" ]; then
    echo "⚠️  Entorno virtual no encontrado. Ejecuta primero: ./setup_ubuntu.sh"
    exit 1
fi

# Verificar si la base de datos existe
if [ ! -f "jira.db" ]; then
    echo "🗄️  Inicializando base de datos..."
    source venv/bin/activate
    python3 -m backend.init_db
fi

# Matar procesos anteriores si existen
pkill -f "uvicorn backend.main:app" 2>/dev/null || true
pkill -f "vite" 2>/dev/null || true

# Función para limpiar procesos al salir
cleanup() {
    echo ""
    echo "🛑 Deteniendo servicios..."
    pkill -P $$ 2>/dev/null || true
    exit 0
}

trap cleanup SIGINT SIGTERM

# Iniciar backend en segundo plano
echo "🔧 Iniciando Backend (FastAPI) en http://localhost:8000..."
source venv/bin/activate
uvicorn backend.main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Esperar un momento para que el backend inicie
sleep 3

# Iniciar frontend en segundo plano
echo "🎨 Iniciando Frontend (Vite) en http://localhost:3000..."
cd frontend
npm run dev -- --host 0.0.0.0 &
FRONTEND_PID=$!
cd ..

# Esperar un momento
sleep 2

echo ""
echo "=============================================="
echo "       ✅ Servicios iniciados!"
echo "=============================================="
echo ""
echo "🌐 Backend API:  http://localhost:8000"
echo "📚 API Docs:    http://localhost:8000/docs"
echo "🎨 Frontend:    http://localhost:3000"
echo ""
echo "📋 Credenciales:"
echo "   admin@empresa.com / admin123"
echo ""
echo "⚠️  Presiona Ctrl+C para detener todos los servicios"
echo ""

# Esperar a que los procesos terminen
wait
