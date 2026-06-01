
# 🎯 AgileFlow - Tablero Ágil y Diagrama de Gantt

¡Bienvenido/a! Este es un proyecto completo de gestión de proyectos estilo Jira, ideal para aprender sobre desarrollo full stack. Está diseñado para que un programador junior pueda entenderlo y usar fácilmente.

## 📚 ¿Qué aprenderás aquí?
- Cómo hacer un **backend** con FastAPI (una herramienta moderna y rápida para APIs)
- Cómo hacer un **frontend** con React 19 y TypeScript (para interfaces de usuario bonitas y seguras)
- Cómo conectar frontend y backend
- Cómo usar bases de datos con SQLAlchemy
- Cómo manejar autenticación (login seguro)
- Cómo visualizar proyectos con un diagrama de Gantt

---

## 🛠️ Stack Tecnológico (y para qué sirve cada cosa)

### Backend (la parte que "maneja los datos" en el servidor)
- **FastAPI**: Framework web super rápido para hacer APIs en Python
- **SQLAlchemy**: Herramienta para interactuar con bases de datos sin escribir SQL manualmente (llamada ORM)
- **Pydantic**: Valida los datos que entran y salen de la API (evita errores!)
- **Alembic**: Herramienta para migrar bases de datos (cambiar la estructura sin perder datos)
- **Python-JOSE**: Maneja la autenticación segura con tokens JWT
- **Passlib**: Encripta las contraseñas de los usuarios (nunca guardarlas en texto plano!)
- **SQLite**: Base de datos simple en un archivo (perfecta para desarrollo, no necesitas instalar nada extra!)

### Frontend (la parte que ve el usuario en el navegador)
- **React 19**: Librería para hacer interfaces de usuario componentizadas
- **TypeScript**: Añade tipos a JavaScript para evitar errores
- **Vite**: Herramienta para compilar y correr el frontend super rápido
- **Tailwind CSS**: Framework de estilos para hacer interfaces bonitas sin escribir mucho CSS
- **Lucide React**: Paquete de íconos bonitos y gratuitos

---

## 🚀 Empezando (Paso a Paso para Todos los Sistemas Operativos)

### 📋 Prerrequisitos (¡instala esto primero!)
Antes de empezar, necesitas tener estas herramientas instaladas:
1. **Python 3.9 o superior**: https://www.python.org/downloads/
2. **Node.js 18 o superior**: https://nodejs.org/es/
3. **npm**: Viene incluido con Node.js
4. **Git**: Para descargar el código (opcional si ya tienes el código)

### 💻 Paso 1: Clona o descarga el proyecto
Si usas Git:
```bash
git clone https://github.com/cuenta25/board.git
cd board
```
Si no, simplemente descarga el ZIP del repositorio y extrae los archivos.

---

## 🐧 Instalación en Ubuntu/Linux

### Opción 1: Script de instalación automática (más fácil!)
```bash
# Hacemos el script ejecutable
chmod +x setup_ubuntu.sh startup.sh

# Ejecutamos el setup (instala todas las dependencias automáticamente)
./setup_ubuntu.sh

# Iniciamos la aplicación
./startup.sh
```

### Opción 2: Instalación manual (para aprender)
1. **Creamos un entorno virtual de Python**
   - ¿Qué es un entorno virtual? Es un espacio aislado para instalar dependencias del proyecto, así no afectas a otros proyectos Python en tu máquina!
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # Activa el entorno virtual (verás (venv) al principio de la terminal)
   ```

2. **Instalamos dependencias del backend**
   ```bash
   pip install -r requirements.txt
   ```

3. **Instalamos dependencias del frontend**
   ```bash
   cd frontend
   npm install
   cd ..  # Volvemos a la carpeta principal
   ```

4. **Inicializamos la base de datos con datos de ejemplo**
   ```bash
   python3 -m backend.init_db
   ```

5. **Iniciamos la aplicación**
   ```bash
   ./startup.sh  # O ejecuta backend y frontend por separado (ver sección "Desarrollo")
   ```

---

## 🪟 Instalación en Windows

### Opción 1: Script de instalación automática (más fácil!)
1. Doble click en `setup_windows.bat`
2. Doble click en `startup.bat`

### Opción 2: Instalación manual
1. **Creamos un entorno virtual**
   ```batch
   python -m venv venv
   venv\Scripts\activate
   ```

2. **Instalamos dependencias del backend**
   ```batch
   pip install -r requirements.txt
   ```

3. **Instalamos dependencias del frontend**
   ```batch
   cd frontend
   npm install
   cd ..
   ```

4. **Inicializamos la base de datos**
   ```batch
   python -m backend.init_db
   ```

5. **Iniciamos la aplicación**
   Doble click en `startup.bat`

---

## 🔑 Credenciales de Prueba (Para iniciar sesión!)
¡Usa estas cuentas para probar todas las funcionalidades!

| Correo | Contraseña | Rol | ¿Qué puede hacer? |
|--------|------------|-----|--------------------|
| `admin@empresa.com` | `admin123` | Administrador | Todo (gestionar usuarios, proyectos, etc.) |
| `sofia.po@empresa.com` | `password123` | Product Owner | Priorizar tareas y gestionar backlog |
| `mateo.dev@empresa.com` | `password123` | Desarrollador | Mover tareas por el tablero Kanban |
| `valeria.qa@empresa.com` | `password123` | QA Lead | Reportar y seguir bugs |

---

## 📂 Estructura del Proyecto (¡Entiende cada archivo!)
```
board/
├── backend/                 # Todo el código del servidor
│   ├── __init__.py          # Indica que esta carpeta es un paquete Python
│   ├── main.py              # Punto de entrada de la API (aquí empieza todo!)
│   ├── database.py          # Configuración de la base de datos
│   ├── models.py            # Define las tablas de la base de datos (como "User", "Issue")
│   ├── schemas.py           # Define la estructura de los datos que enviamos/recibimos
│   ├── security.py          # Lógica de login y encriptación de contraseñas
│   ├── config.py            # Variables de configuración (cargadas del .env)
│   ├── init_db.py           # Script para crear la base de datos y datos de ejemplo
│   └── routers/             # Carpeta con todas las rutas de la API (endpoints)
│       ├── auth.py          # Endpoints de login/registro
│       ├── users.py         # Endpoints para gestionar usuarios
│       ├── projects.py      # Endpoints para gestionar proyectos
│       ├── sprints.py       # Endpoints para gestionar sprints
│       ├── issues.py        # Endpoints para gestionar tareas (issues)
│       ├── gantt.py         # Endpoints para el diagrama de Gantt
│       └── audit.py         # Endpoints para ver el historial de cambios
│
├── frontend/                # Todo el código del navegador
│   ├── src/
│   │   ├── components/      # Componentes React reutilizables
│   │   │   ├── LoginPage.tsx       # Página de login
│   │   │   ├── Header.tsx          # Barra superior
│   │   │   ├── Sidebar.tsx         # Menú lateral (con funcionalidad de plegado!)
│   │   │   ├── KanbanBoard.tsx     # Tablero Kanban
│   │   │   ├── BacklogView.tsx     # Vista de backlog
│   │   │   ├── BugTrackingView.tsx # Vista para bugs
│   │   │   ├── GanttChart.tsx      # Nuestro diagrama de Gantt!
│   │   │   ├── AdminPanel.tsx      # Panel de administrador
│   │   │   └── ...otros
│   │   ├── App.tsx          # Componente principal de la app
│   │   ├── api.ts           # Funciones para comunicarse con el backend
│   │   ├── types.ts         # Tipos TypeScript (para que el código sea más seguro)
│   │   └── main.tsx         # Punto de entrada del frontend
│   ├── index.html           # HTML básico (donde se monta React)
│   ├── package.json         # Dependencies y scripts del frontend
│   └── vite.config.ts       # Configuración de Vite
│
├── alembic/                 # Migraciones de base de datos
├── alembic.ini              # Configuración de Alembic
├── requirements.txt         # Lista de dependencias del backend
├── .env.example             # Ejemplo de variables de entorno
├── setup_ubuntu.sh          # Script de setup para Ubuntu
└── startup.sh               # Script para iniciar la app
```

---

## 👨💻 Desarrollo (¡Trabaja en el proyecto!)

### Correr el backend separadamente
```bash
# Asegúrate de tener el entorno virtual activado!
source venv/bin/activate  # En Ubuntu/Linux
venv\Scripts\activate      # En Windows

uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```
- API: `http://localhost:8000`
- Documentación de la API (Swagger UI, ¡prueba los endpoints aquí!): `http://localhost:8000/docs`

### Correr el frontend separadamente
```bash
cd frontend
npm run dev
```
- Frontend: `http://localhost:3000`

---

## 🔧 Variables de Entorno
Crea un archivo llamado `.env` en la carpeta principal (usa `.env.example` como plantilla):
```env
# Clave secreta para JWT (cámbiala en producción!)
SECRET_KEY=tu-clave-secreta-super-segura-aqui
# URL de la base de datos
DATABASE_URL=sqlite:///./jira.db
# URL del backend para el frontend
VITE_API_URL=http://localhost:8000/api
```

---

## ✅ Funcionalidades del Proyecto
- 🔐 Autenticación segura con JWT
- 👥 Gestión de usuarios
- 📊 Gestión de proyectos
- 🏃 Gestión de Sprints
- 📝 Trackeo de tareas (User Stories, Tareas, Bugs)
- 🎯 Tablero Kanban visual
- 📋 Backlog organizado
- 🐛 Vista especial para bugs
- 📅 Diagrama de Gantt para planificar proyectos
- 📜 Historial de cambios (audit log)
- 📱 Diseño responsive (se ve bien en teléfonos!)

---

## 💡 Tips para Programadores Junior

### Errores Comunes y Cómo Solucionarlos
1. **"No se encuentra el comando python/python3"**: Asegúrate de que Python esté en el PATH de tu sistema.
2. **"No se encuentra el módulo XYZ"**: Asegúrate de que el entorno virtual está activado y de que has ejecutado `pip install -r requirements.txt`.
3. **"Error al conectar con la API"**: Asegúrate de que el backend está corriendo en `http://localhost:8000`.
4. **El frontend no se abre**: Asegúrate de que el puerto 3000 está libre.

### ¿Por dónde empiezo a explorar el código?
1. **Backend**: Empieza por `backend/main.py` (aquí se define la app FastAPI) y `backend/models.py` (verás todas las tablas de la BD).
2. **Frontend**: Empieza por `frontend/src/App.tsx` (componente principal) y `frontend/src/components/` (verás todas las pantallas).

---

## ⬆️ Subir cambios a GitHub
Si haces cambios y quieres guardarlos en tu repositorio:
```bash
git add .
git commit -m "Describe lo que cambiaste aquí"
git push origin main
```

---

## 🤝 Contribuciones
¡Este proyecto es para aprender! Si tienes ideas o encuentras errores, ¡siéntete libre de abrir un issue o un pull request!

---

## 📄 Licencia
MIT License (usa el código para lo que quieras!)
