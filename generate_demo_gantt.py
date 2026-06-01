
import sys
from datetime import datetime, timedelta
import uuid

sys.path.insert(0, '/home/kasm-user/arkanod/board')

from backend.database import SessionLocal, engine
from backend.models import Base, User, UserRole, Project, Sprint, SprintStatus, Issue, IssueType, IssuePriority, IssueStatus, GanttBoard, GanttTask, GanttTaskStatus

# Crear tablas si no existen
Base.metadata.create_all(bind=engine)

def init_db():
    db = SessionLocal()
    try:
        # 1. Crear usuarios de demo
        print("📝 Creando usuarios de demo...")
        users_data = [
            {"name": "Mateo Dev", "email": "mateo.dev@empresa.com", "password": "password123", "role": UserRole.dev, "color": "bg-blue-500"},
            {"name": "Sofía PO", "email": "sofia.po@empresa.com", "password": "password123", "role": UserRole.po, "color": "bg-green-500"},
            {"name": "Valeria QA", "email": "valeria.qa@empresa.com", "password": "password123", "role": UserRole.qa, "color": "bg-yellow-500"},
            {"name": "Admin", "email": "admin@empresa.com", "password": "admin123", "role": UserRole.admin, "color": "bg-purple-500"},
        ]
        
        users = []
        for user_data in users_data:
            existing = db.query(User).filter(User.email == user_data["email"]).first()
            if existing:
                users.append(existing)
            else:
                # Simulamos hashing simple (solo demo)
                from backend.security import get_password_hash
                hashed_pwd = get_password_hash(user_data["password"])
                new_user = User(
                    id=str(uuid.uuid4()),
                    name=user_data["name"],
                    email=user_data["email"],
                    hashed_password=hashed_pwd,
                    role=user_data["role"],
                    color=user_data["color"]
                )
                db.add(new_user)
                db.commit()
                db.refresh(new_user)
                users.append(new_user)
        
        admin_user = next(u for u in users if u.role == UserRole.admin)
        
        # 2. Crear proyecto de demo
        print("📁 Creando proyecto de demo...")
        project_name = "Proyecto de Desarrollo Web - Demo Gantt"
        project_key = "GNT"
        existing_project = db.query(Project).filter(Project.key == project_key).first()
        if not existing_project:
            project = Project(
                id=str(uuid.uuid4()),
                name=project_name,
                key=project_key,
                description="Proyecto de demostración para visualizar el diagrama de Gantt con datos sintéticos",
                leadId=admin_user.id
            )
            db.add(project)
            db.commit()
            db.refresh(project)
        else:
            project = existing_project
        
        # 3. Crear sprints de demo
        print("🏃 Creando sprints de demo...")
        today = datetime.today()
        sprints_data = [
            {"name": "Sprint 1: Inicio del Proyecto", "goal": "Definir requerimientos y arquitectura", "startDate": today, "endDate": today + timedelta(weeks=2)},
            {"name": "Sprint 2: Desarrollo Frontend", "goal": "Implementar componentes UI/UX", "startDate": today + timedelta(weeks=2), "endDate": today + timedelta(weeks=4)},
            {"name": "Sprint 3: Desarrollo Backend", "goal": "API y base de datos", "startDate": today + timedelta(weeks=4), "endDate": today + timedelta(weeks=6)},
            {"name": "Sprint 4: Testing y Lanzamiento", "goal": "Pruebas y despliegue", "startDate": today + timedelta(weeks=6), "endDate": today + timedelta(weeks=8)},
        ]
        
        sprints = []
        for i, sprint_data in enumerate(sprints_data):
            existing_sprint = db.query(Sprint).filter(Sprint.name == sprint_data["name"], Sprint.projectId == project.id).first()
            if not existing_sprint:
                sprint = Sprint(
                    id=str(uuid.uuid4()),
                    name=sprint_data["name"],
                    goal=sprint_data["goal"],
                    startDate=sprint_data["startDate"],
                    endDate=sprint_data["endDate"],
                    status=SprintStatus.active if i == 0 else SprintStatus.not_started,
                    projectId=project.id
                )
                db.add(sprint)
                db.commit()
                db.refresh(sprint)
                sprints.append(sprint)
            else:
                sprints.append(existing_sprint)
        
        # 4. Crear issues (tareas) de demo
        print("✅ Creando issues de demo...")
        issues_data = [
            {"title": "Definir requerimientos funcionales", "description": "Definir todos los requerimientos del proyecto", "type": IssueType.story, "priority": IssuePriority.highest, "status": IssueStatus.done, "storyPoints": 5, "sprint_idx": 0, "assignee_idx": 1, "startDate": today, "endDate": today + timedelta(days=5)},
            {"title": "Diseñar mockups de UI", "description": "Crear diseño visual de la aplicación", "type": IssueType.task, "priority": IssuePriority.high, "status": IssueStatus.done, "storyPoints": 3, "sprint_idx": 0, "assignee_idx": 0, "startDate": today + timedelta(days=2), "endDate": today + timedelta(days=8)},
            {"title": "Configurar entorno de desarrollo", "description": "Instalar herramientas y configurar repositorio", "type": IssueType.task, "priority": IssuePriority.highest, "status": IssueStatus.in_progress, "storyPoints": 2, "sprint_idx": 0, "assignee_idx": 0, "startDate": today, "endDate": today + timedelta(days=3)},
            {"title": "Implementar componente Kanban", "description": "Crear tablero Kanban", "type": IssueType.story, "priority": IssuePriority.high, "status": IssueStatus.in_progress, "storyPoints": 8, "sprint_idx": 1, "assignee_idx": 0, "startDate": sprints[1].startDate, "endDate": sprints[1].startDate + timedelta(days=7)},
            {"title": "Diseñar base de datos", "description": "Modelado de datos", "type": IssueType.task, "priority": IssuePriority.highest, "status": IssueStatus.todo, "storyPoints": 5, "sprint_idx": 1, "assignee_idx": 3, "startDate": sprints[1].startDate, "endDate": sprints[1].startDate + timedelta(days=5)},
            {"title": "Desarrollar API REST", "description": "Endpoints para CRUD de issues", "type": IssueType.story, "priority": IssuePriority.highest, "status": IssueStatus.todo, "storyPoints": 13, "sprint_idx": 2, "assignee_idx": 0, "startDate": sprints[2].startDate, "endDate": sprints[2].startDate + timedelta(days=10)},
            {"title": "Implementar autenticación", "description": "Login y seguridad", "type": IssueType.task, "priority": IssuePriority.high, "status": IssueStatus.todo, "storyPoints": 8, "sprint_idx": 2, "assignee_idx": 3, "startDate": sprints[2].startDate + timedelta(days=3), "endDate": sprints[2].startDate + timedelta(days=10)},
            {"title": "Pruebas unitarias", "description": "Testing de todas las funcionalidades", "type": IssueType.task, "priority": IssuePriority.high, "status": IssueStatus.todo, "storyPoints": 5, "sprint_idx": 3, "assignee_idx": 2, "startDate": sprints[3].startDate, "endDate": sprints[3].startDate + timedelta(days=7)},
            {"title": "Despliegue a producción", "description": "Lanzamiento oficial", "type": IssueType.task, "priority": IssuePriority.highest, "status": IssueStatus.todo, "storyPoints": 3, "sprint_idx": 3, "assignee_idx": 3, "startDate": sprints[3].startDate + timedelta(days=5), "endDate": sprints[3].endDate},
            {"title": "Fix bug de login", "description": "Error al iniciar sesión en Firefox", "type": IssueType.bug, "priority": IssuePriority.medium, "status": IssueStatus.backlog, "storyPoints": 1, "sprint_idx": 3, "assignee_idx": 0, "startDate": sprints[3].startDate, "endDate": sprints[3].startDate + timedelta(days=2)},
        ]
        
        for issue_data in issues_data:
            existing_issue = db.query(Issue).filter(Issue.title == issue_data["title"], Issue.projectId == project.id).first()
            if not existing_issue:
                sprint = sprints[issue_data["sprint_idx"]]
                assignee = users[issue_data["assignee_idx"]]
                issue = Issue(
                    id=str(uuid.uuid4()),
                    title=issue_data["title"],
                    description=issue_data["description"],
                    type=issue_data["type"],
                    priority=issue_data["priority"],
                    status=issue_data["status"],
                    assigneeId=assignee.id,
                    reporterId=admin_user.id,
                    sprintId=sprint.id,
                    projectId=project.id,
                    storyPoints=issue_data["storyPoints"],
                    startDate=issue_data["startDate"],
                    endDate=issue_data["endDate"],
                )
                db.add(issue)
        
        # 5. Crear board de Gantt con tareas
        print("📊 Creando board de Gantt...")
        existing_board = db.query(GanttBoard).filter(GanttBoard.name == "Demo Board - Proyecto Web").first()
        if not existing_board:
            gantt_board = GanttBoard(
                id=str(uuid.uuid4()),
                name="Demo Board - Proyecto Web",
                description="Board de Gantt con datos sintéticos para demostración",
                projectId=project.id,
                startDate=today,
                endDate=today + timedelta(weeks=8),
            )
            db.add(gantt_board)
            db.flush()
            
            gantt_tasks_data = [
                {"id": "task-1", "name": "Definir requerimientos", "description": "Definir requerimientos funcionales", "status": GanttTaskStatus.completed, "startDate": today, "endDate": today + timedelta(days=5), "assignee": users[1].name, "storyPoints": 5, "sprintName": "Sprint 1"},
                {"id": "task-2", "name": "Diseñar mockups", "description": "Diseño visual de UI", "status": GanttTaskStatus.completed, "startDate": today + timedelta(days=2), "endDate": today + timedelta(days=8), "assignee": users[0].name, "storyPoints": 3, "sprintName": "Sprint 1", "dependsOn": "task-1"},
                {"id": "task-3", "name": "Configurar entorno", "description": "Entorno de desarrollo", "status": GanttTaskStatus.in_progress, "startDate": today, "endDate": today + timedelta(days=3), "assignee": users[0].name, "storyPoints": 2, "sprintName": "Sprint 1"},
                {"id": "task-4", "name": "Implementar Kanban", "description": "Tablero Kanban", "status": GanttTaskStatus.in_progress, "startDate": sprints[1].startDate, "endDate": sprints[1].endDate, "assignee": users[0].name, "storyPoints": 8, "sprintName": "Sprint 2", "dependsOn": "task-2"},
                {"id": "task-5", "name": "Diseñar BD", "description": "Modelado de datos", "status": GanttTaskStatus.not_started, "startDate": sprints[1].startDate, "endDate": sprints[1].startDate + timedelta(days=5), "assignee": users[3].name, "storyPoints": 5, "sprintName": "Sprint 2", "dependsOn": "task-1"},
                {"id": "task-6", "name": "API REST", "description": "Endpoints", "status": GanttTaskStatus.not_started, "startDate": sprints[2].startDate, "endDate": sprints[2].endDate, "assignee": users[0].name, "storyPoints": 13, "sprintName": "Sprint 3", "dependsOn": "task-4,task-5"},
                {"id": "task-7", "name": "Autenticación", "description": "Seguridad", "status": GanttTaskStatus.not_started, "startDate": sprints[2].startDate + timedelta(days=3), "endDate": sprints[2].endDate, "assignee": users[3].name, "storyPoints": 8, "sprintName": "Sprint 3", "dependsOn": "task-5"},
                {"id": "task-8", "name": "Testing", "description": "Pruebas", "status": GanttTaskStatus.not_started, "startDate": sprints[3].startDate, "endDate": sprints[3].startDate + timedelta(days=7), "assignee": users[2].name, "storyPoints": 5, "sprintName": "Sprint 4", "dependsOn": "task-6,task-7"},
                {"id": "task-9", "name": "Despliegue", "description": "Lanzamiento", "status": GanttTaskStatus.not_started, "startDate": sprints[3].startDate + timedelta(days=5), "endDate": sprints[3].endDate, "assignee": users[3].name, "storyPoints": 3, "sprintName": "Sprint 4", "dependsOn": "task-8"},
            ]
            
            for task_data in gantt_tasks_data:
                gantt_task = GanttTask(
                    id=task_data["id"],
                    name=task_data["name"],
                    description=task_data["description"],
                    status=task_data["status"],
                    startDate=task_data["startDate"],
                    endDate=task_data["endDate"],
                    assignee=task_data["assignee"],
                    storyPoints=task_data["storyPoints"],
                    dependsOn=task_data.get("dependsOn"),
                    sprintName=task_data["sprintName"],
                    boardId=gantt_board.id,
                )
                db.add(gantt_task)
            
            db.commit()
        
        print("✅ Datos de demo generados con éxito!")
        print("\n📋 Credenciales de acceso:")
        for u in users:
            print(f"  - {u.name}: {u.email} / password123")
        print(f"  - Admin: admin@empresa.com / admin123")
        print(f"\n📊 Proyecto creado: {project.name}")
        print(f"🔑 Key del proyecto: {project.key}")
        
    except Exception as e:
        db.rollback()
        print(f"❌ Error: {e}")
        import traceback
        traceback.print_exc()
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
