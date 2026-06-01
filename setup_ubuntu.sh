#!/bin/bash

# Script de configuración para Ubuntu - Jira Clone
# Este script instala todas las dependencias necesarias

echo "=============================================="
echo "   Configuración de entorno para Jira Clone"
echo "=============================================="
echo ""

# Actualizar repositorios
echo "📦 Actualizando repositorios..."
sudo apt-get update -y

# Instalar Python 3 y pip
echo "🐍 Instalando Python 3 y pip..."
sudo apt-get install -y python3 python3-pip python3-venv

# Instalar Node.js y npm (versión LTS)
echo "🟢 Instalando Node.js LTS..."
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar git (si no está instalado)
echo "🔧 Instalando herramientas adicionales..."
sudo apt-get install -y git curl

# Verificar instalaciones
echo ""
echo "✅ Versiones instaladas:"
python3 --version
pip3 --version
node --version
npm --version

# Crear entorno virtual Python
echo ""
echo "🌱 Creando entorno virtual Python..."
python3 -m venv venv

# Activar entorno virtual e instalar dependencias
echo "📚 Instalando dependencias del backend..."
source venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt

# Instalar dependencias del frontend
echo "📱 Instalando dependencias del frontend..."
cd frontend
npm install
cd ..

# Inicializar base de datos
echo ""
echo "🗄️ Inicializando base de datos..."
source venv/bin/activate
python3 -m backend.init_db

echo ""
echo "=============================================="
echo "   ✅ Configuración completada con éxito!"
echo "=============================================="
echo ""
echo "📋 Credenciales por defecto:"
echo "   - Admin: admin@empresa.com / admin123"
echo "   - Product Owner: sofia.po@empresa.com / password123"
echo "   - Developer: mateo.dev@empresa.com / password123"
echo "   - QA Lead: valeria.qa@empresa.com / password123"
echo ""
echo "🚀 Para iniciar la aplicación, ejecuta: ./startup.sh"
echo ""
