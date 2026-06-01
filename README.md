# Jira Clone - Full Stack Project Management

A complete Jira-like project management system with FastAPI backend and React frontend, featuring JWT authentication, SQLAlchemy ORM, and SQLite database.

## Tech Stack

### Backend
- **FastAPI** - Modern, fast (high-performance), web framework for building APIs
- **SQLAlchemy** - SQL toolkit and Object Relational Mapper
- **Pydantic** - Data validation using Python type annotations
- **Alembic** - Lightweight database migration tool
- **Python-JOSE** - JWT authentication implementation
- **Passlib** - Password hashing library
- **SQLite** - File-based SQL database

### Frontend
- **React 19** - Latest React version
- **TypeScript** - Type-safe development
- **Vite** - Lightning fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icons

## Features

✅ User Authentication with JWT tokens
✅ User Management (Admin panel)
✅ Project Management
✅ Sprint Planning & Execution
✅ Issue Tracking (Tasks, Stories, Bugs)
✅ Kanban Board View
✅ Backlog Management
✅ Bug Tracking View
✅ Audit Logging
✅ Responsive Design

## Quick Start (Ubuntu/Linux)

### 1. Automatic Setup
```bash
# Make scripts executable
chmod +x setup_ubuntu.sh startup.sh

# Run setup (installs all dependencies)
./setup_ubuntu.sh

# Start the application
./startup.sh
```

## Quick Start (Windows)

### 1. Automatic Setup (Recommended)
```batch
# Run the setup script (installs all dependencies automatically)
setup_windows.bat

# Start the application
startup.bat
```

### 2. Manual Setup
```bash
# Create Python virtual environment
python -m venv venv
venv\Scripts\activate

# Install Python dependencies
pip install -r requirements.txt

# Install frontend dependencies
cd frontend
npm install
cd ..

# Initialize database
python -m backend.init_db

# Start the application
startup.bat
```

## Manual Installation & Setup

### Prerequisites
- **Python 3.9+** - For backend
- **Node.js 18+** - For frontend
- **npm or yarn** - Package manager

### Backend Setup

Create and activate a virtual environment:
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

Install Python dependencies:
```bash
pip install -r requirements.txt
```

Initialize the database with sample data:
```bash
python -m backend.init_db
```

Start the backend server:
```bash
uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
```

The backend API will be available at `http://localhost:8000`

API Documentation:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

### Frontend Setup

Install npm dependencies:
```bash
cd frontend
npm install
```

Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Default Credentials

You can use these pre-configured users to log in:

| Email | Password | Role |
|-------|----------|------|
| admin@empresa.com | admin123 | Admin |
| sofia.po@empresa.com | password123 | Product Owner |
| mateo.dev@empresa.com | password123 | Developer |
| valeria.qa@empresa.com | password123 | QA Lead |

## Project Structure

```
jira/
├── backend/
│   ├── __init__.py
│   ├── main.py              # FastAPI app entry point
│   ├── database.py          # Database configuration
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── security.py          # JWT and password handling
│   ├── config.py            # Configuration settings
│   ├── init_db.py           # Database initialization
│   └── routers/
│       ├── __init__.py
│       ├── auth.py          # Authentication endpoints
│       ├── users.py         # User management endpoints
│       ├── projects.py      # Project management endpoints
│       ├── sprints.py       # Sprint management endpoints
│       ├── issues.py        # Issue management endpoints
│       └── audit.py         # Audit log endpoints
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoginPage.tsx    # Login screen
│   │   │   ├── Header.tsx       # Top navigation
│   │   │   ├── Sidebar.tsx      # Side menu
│   │   │   ├── KanbanBoard.tsx  # Kanban view
│   │   │   ├── BacklogView.tsx  # Backlog view
│   │   │   ├── BugTrackingView.tsx
│   │   │   ├── AdminPanel.tsx
│   │   │   ├── IssueDetailModal.tsx
│   │   │   └── CreateIssueModal.tsx
│   │   ├── App.tsx              # Main app component
│   │   ├── api.ts               # API client
│   │   ├── types.ts             # TypeScript types
│   │   ├── data.ts              # Sample data (legacy)
│   │   ├── main.tsx             # App entry
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── alembic/                 # Database migrations
├── alembic.ini
├── requirements.txt
├── .env
├── .env.example
├── setup_ubuntu.sh          # Ubuntu setup script
├── startup.sh               # Linux startup script
├── setup_windows.bat       # Windows setup script
├── startup.bat              # Windows startup script
├── prompt.md                # Complete prompt to reproduce
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login (returns JWT token)
- `GET /api/auth/me` - Get current user info

### Users
- `GET /api/users` - List all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create new user
- `DELETE /api/users/{id}` - Delete user

### Projects
- `GET /api/projects` - List all projects
- `GET /api/projects/{id}` - Get project by ID
- `POST /api/projects` - Create new project
- `DELETE /api/projects/{id}` - Delete project

### Sprints
- `GET /api/sprints` - List sprints (filter by project_id)
- `GET /api/sprints/{id}` - Get sprint by ID
- `POST /api/sprints` - Create new sprint
- `PUT /api/sprints/{id}` - Update sprint
- `DELETE /api/sprints/{id}` - Delete sprint

### Issues
- `GET /api/issues` - List issues (filter by project_id, sprint_id)
- `GET /api/issues/{id}` - Get issue by ID
- `POST /api/issues` - Create new issue
- `PUT /api/issues/{id}` - Update issue
- `DELETE /api/issues/{id}` - Delete issue

### Audit Logs
- `GET /api/audit` - List all audit logs
- `POST /api/audit` - Create audit log

## Environment Variables

Copy `.env.example` to `.env` and adjust values:

```env
# Backend Configuration
SECRET_KEY=your-super-secret-key-change-this-in-production
DATABASE_URL=sqlite:///./jira.db

# Frontend Configuration
VITE_API_URL=http://localhost:8000/api
```

## Development

### Backend Development
The backend uses `uvicorn` with auto-reload. Any changes to Python files will automatically reload the server.

### Frontend Development
The frontend uses Vite with Hot Module Replacement (HMR). Changes to React components will update instantly in the browser.

### Database Migrations (Alembic)
To create a new migration after changing models:
```bash
alembic revision --autogenerate -m "description of changes"
alembic upgrade head
```

## Production Deployment

### Backend
```bash
pip install -r requirements.txt
python -m backend.init_db
uvicorn backend.main:app --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## Security Notes

- Never commit `.env` with real secrets to version control
- Change the `SECRET_KEY` in production
- Use HTTPS in production
- Consider using a more robust database (PostgreSQL, MySQL) in production
- Implement proper rate limiting
- Add input validation and sanitization

## License

MIT
