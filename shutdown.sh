#!/bin/bash

# Script de apagado para Jira Clone
# Mata todos los procesos del backend y frontend

echo "=============================================="
echo "       🛑 Apagando Jira Clone"
echo "=============================================="
echo ""

# Matar procesos de uvicorn (backend)
echo "🔧 Matando backend (uvicorn)..."
pkill -f "uvicorn backend.main:app" 2>/dev/null || true

# Matar procesos de vite (frontend)
echo "🎨 Matando frontend (vite)..."
pkill -f "vite --port=3000" 2>/dev/null || true

echo ""
echo "=============================================="
echo "       ✅ Servicios apagados!"
echo "=============================================="
