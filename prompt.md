# Prompt completo para recrear el proyecto Jira Clone

## Solicitud original del usuario

"en base a estos ficheros que son el backend, necesito que me generes un frontend, con los siguientes requisitos. fastapi pydantic sqlalchemy alembic, y sqlite. que sea lo mas parecido a jira, que tenga un panel de administracion,. y un logeo. que las apis sean con jwt de seguridad"

## Contexto inicial
- El proyecto ya tenía un frontend React en la carpeta `src/` con componentes estilo Jira
- Los archivos del frontend estaban en la raíz del proyecto
- El backend se creó desde cero con FastAPI

## Stack tecnológico
- **Backend**: FastAPI, SQLAlchemy, Pydantic, Alembic, SQLite, JWT (python-jose), passlib
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Lucide React

## Funcionalidades requeridas
1. FastAPI backend con SQLAlchemy y Pydantic
2. Autenticación JWT (login, registro, rutas protegidas)
3. Panel de administración
4. Interfaz estilo Jira (Kanban, Backlog, Bugs)
5. Base de datos SQLite
6. Alembic para migraciones
7. APIs REST completas para:
   - Usuarios
   - Proyectos
   - Sprints
   - Issues/Tickets
   - Comentarios
   - Historial de cambios
   - Audit Log

## Estructura final del proyecto
```
jira/
├── backend/
│   ├── __init__.py
│   ├── main.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── security.py
│   ├── config.py
│   ├── init_db.py
│   └── routers/
│       ├── __init__.py
│       ├── auth.py
│       ├── users.py
│       ├── projects.py
│       ├── sprints.py
│       ├── issues.py
│       └── audit.py
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── App.tsx
│   │   ├── api.ts
│   │   ├── main.tsx
│   │   └── ...
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   └── ...
├── alembic/
├── .env
├── requirements.txt
├── setup_ubuntu.sh
├── startup.sh
└── README.md
```

## Pasos de implementación
1. Crear estructura del backend FastAPI
2. Implementar modelos SQLAlchemy
3. Crear schemas Pydantic
4. Implementar seguridad JWT
5. Crear routers con endpoints CRUD
6. Configurar Alembic
7. Crear script de inicialización con datos de ejemplo
8. Crear LoginPage.tsx y actualizar App.tsx para integración API
9. Crear api.ts cliente
10. Actualizar Header.tsx con logout
11. Mover archivos frontend a carpeta frontend/
12. Crear setup_ubuntu.sh y startup.sh
13. Actualizar README.md

## Credenciales por defecto
- admin@empresa.com / admin123
- sofia.po@empresa.com / password123
- mateo.dev@empresa.com / password123
- valeria.qa@empresa.com / password123
