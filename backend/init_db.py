from .database import SessionLocal, engine, Base
from .models import User, Project, Sprint, Issue, Comment, HistoryLog, AuditLog, GanttBoard, GanttTask
from .models import UserRole, SprintStatus, IssueType, IssuePriority, IssueStatus, BugSeverity, GanttTaskStatus
from .security import get_password_hash
from datetime import datetime, timedelta

def init_db():
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    try:
        if db.query(User).count() > 0:
            print("Database already initialized!")
            return
        
        # Create Users
        users = [
            User(
                id="usr-1",
                name="Alejandra Admin",
                email="admin@empresa.com",
                hashed_password=get_password_hash("admin123"),
                role=UserRole.admin,
                avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
                color="bg-indigo-600"
            ),
            User(
                id="usr-2",
                name="Sofía Sánchez",
                email="sofia.po@empresa.com",
                hashed_password=get_password_hash("password123"),
                role=UserRole.po,
                avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
                color="bg-rose-500"
            ),
            User(
                id="usr-3",
                name="Mateo Mendoza",
                email="mateo.dev@empresa.com",
                hashed_password=get_password_hash("password123"),
                role=UserRole.dev,
                avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
                color="bg-emerald-500"
            ),
            User(
                id="usr-4",
                name="Valeria Vega",
                email="valeria.qa@empresa.com",
                hashed_password=get_password_hash("password123"),
                role=UserRole.qa,
                avatar="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
                color="bg-amber-500"
            )
        ]
        
        for user in users:
            db.add(user)
        
        # Create Projects
        projects = [
            Project(
                id="proj-1",
                name="Plataforma Portal Web",
                key="PORTAL",
                description="Rediseño completo de la interfaz de cliente e integración con pasarela de pagos.",
                leadId="usr-2"
            ),
            Project(
                id="proj-2",
                name="Aplicación Móvil iOS/Android",
                key="MOBILE",
                description="Nueva aplicación nativa en React Native para control de despachos en tiempo real.",
                leadId="usr-3"
            )
        ]
        
        for project in projects:
            db.add(project)
        
        # Create Sprints
        sprints = [
            Sprint(
                id="sprint-1",
                name="Sprint 1: Core de Pagos",
                goal="Integrar API de procesamiento de tarjetas y pasarela de cobros en ambiente de prueba.",
                startDate=datetime(2026, 5, 15),
                endDate=datetime(2026, 5, 29),
                status=SprintStatus.active,
                projectId="proj-1"
            ),
            Sprint(
                id="sprint-2",
                name="Sprint 2: Notificaciones y Perfiles",
                goal="Añadir módulo de registro de usuarios, edición de información de cuenta y alertas push.",
                startDate=datetime(2026, 5, 30),
                endDate=datetime(2026, 6, 13),
                status=SprintStatus.not_started,
                projectId="proj-1"
            ),
            Sprint(
                id="sprint-3",
                name="Sprint 1 Mobile: Estructura Base",
                goal="Inicializar repositorios, flujos de navegación, login mockeado y base de datos local sqlite.",
                startDate=datetime(2026, 5, 18),
                endDate=datetime(2026, 6, 1),
                status=SprintStatus.active,
                projectId="proj-2"
            )
        ]
        
        for sprint in sprints:
            db.add(sprint)
        
        # Create Issues with comments and history
        issue_data = [
            # PORTAL PROJECT
            {
                "id": "PORTAL-101",
                "title": "Integración básica con API de Stripe",
                "description": "Implementar el backend del endpoint /charge para recibir tokens de pago y procesar pagos simples.",
                "type": IssueType.story,
                "priority": IssuePriority.highest,
                "status": IssueStatus.in_progress,
                "assigneeId": "usr-3",
                "reporterId": "usr-2",
                "sprintId": "sprint-1",
                "projectId": "proj-1",
                "storyPoints": 5,
                "comments": [
                    {
                        "id": "c-1",
                        "userId": "usr-3",
                        "userName": "Mateo Mendoza",
                        "userAvatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
                        "content": "Ya configuré las llaves de prueba en el entorno, pero Stripe lanza ocasionalmente un timeout. Revisaré los KeepAlives.",
                        "createdAt": datetime(2026, 5, 19, 11, 20)
                    },
                    {
                        "id": "c-2",
                        "userId": "usr-2",
                        "userName": "Sofía Sánchez",
                        "userAvatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
                        "content": "Excelente, Mateo. Recuerda documentar el webhook para manejar fallos de red asíncronos.",
                        "createdAt": datetime(2026, 5, 19, 14, 40)
                    }
                ],
                "history": [
                    {
                        "id": "h-1",
                        "userId": "usr-2",
                        "userName": "Sofía Sánchez",
                        "field": "status",
                        "from": "todo",
                        "to": "in_progress",
                        "timestamp": datetime(2026, 5, 16, 10, 0)
                    }
                ]
            },
            {
                "id": "PORTAL-102",
                "title": "Diseñar el checkout de pago responsivo",
                "description": "Crear la interfaz de usuario para el carrito y el formulario de ingreso de tarjetas, asegurando un diseño limpio y adaptabilidad móvil.",
                "type": IssueType.story,
                "priority": IssuePriority.high,
                "status": IssueStatus.in_review,
                "assigneeId": "usr-3",
                "reporterId": "usr-2",
                "sprintId": "sprint-1",
                "projectId": "proj-1",
                "storyPoints": 3,
                "comments": [],
                "history": [
                    {
                        "id": "h-2",
                        "userId": "usr-3",
                        "userName": "Mateo Mendoza",
                        "field": "status",
                        "from": "in_progress",
                        "to": "in_review",
                        "timestamp": datetime(2026, 5, 21, 16, 10)
                    }
                ]
            },
            {
                "id": "PORTAL-103",
                "title": "ERROR: El botón de pagar hace doble submit",
                "description": "Al dar doble clic rápido sobre el botón de Confirmar Pago, se gatillan duplicados del cobro en el backend de Stripe.",
                "type": IssueType.bug,
                "priority": IssuePriority.highest,
                "status": IssueStatus.todo,
                "assigneeId": "usr-3",
                "reporterId": "usr-4",
                "sprintId": "sprint-1",
                "projectId": "proj-1",
                "storyPoints": 2,
                "severity": BugSeverity.critical,
                "stepsToReproduce": "1. Agregar cualquier producto al carrito.\n2. Ir al checkout e ingresar datos de tarjeta de prueba.\n3. Presionar repetidas veces (doble clic rápido) el botón \"Confirmar Pago\".\n4. Se creará más de una transacción en el log.",
                "environment": "Chrome 125, macOS, Servidor Backend v1.1.0",
                "comments": [],
                "history": []
            },
            {
                "id": "PORTAL-104",
                "title": "Validar códigos de descuento vencidos",
                "description": "Se requiere que cuando un cupón de descuento esté fuera de fecha, el checkout muestre un mensaje de error elegante en lugar de un error 500.",
                "type": IssueType.bug,
                "priority": IssuePriority.medium,
                "status": IssueStatus.done,
                "assigneeId": "usr-3",
                "reporterId": "usr-4",
                "sprintId": "sprint-1",
                "projectId": "proj-1",
                "storyPoints": 1,
                "severity": BugSeverity.minor,
                "stepsToReproduce": "1. Ingresar cupón \"DESCUENTO2023\" en pasarela.\n2. Presionar aplicar.\n3. Se generaba crash del servidor por falta de captura de error null.",
                "environment": "Safari 17, iOS 17",
                "comments": [
                    {
                        "id": "c-3",
                        "userId": "usr-4",
                        "userName": "Valeria Vega",
                        "userAvatar": "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
                        "content": "Listo, validado. Ahora entrega un mensaje descriptivo indicando el vencimiento.",
                        "createdAt": datetime(2026, 5, 20, 16, 50)
                    }
                ],
                "history": [
                    {
                        "id": "h-3",
                        "userId": "usr-3",
                        "userName": "Mateo Mendoza",
                        "field": "status",
                        "from": "in_review",
                        "to": "done",
                        "timestamp": datetime(2026, 5, 20, 17, 0)
                    }
                ]
            },
            {
                "id": "PORTAL-201",
                "title": "Página de administración de perfiles",
                "description": "Crear vistas para editar nombres, correos electrónicos y cargar fotos de avatar.",
                "type": IssueType.story,
                "priority": IssuePriority.medium,
                "status": IssueStatus.todo,
                "reporterId": "usr-2",
                "sprintId": "sprint-2",
                "projectId": "proj-1",
                "storyPoints": 3,
                "comments": [],
                "history": []
            },
            {
                "id": "PORTAL-202",
                "title": "Servicio de tokens JWT en cookies secure",
                "description": "Configurar el backend para guardar las credenciales del usuario logueado en una cookie de HttpOnly para incrementar la seguridad.",
                "type": IssueType.task,
                "priority": IssuePriority.high,
                "status": IssueStatus.todo,
                "reporterId": "usr-1",
                "sprintId": "sprint-2",
                "projectId": "proj-1",
                "storyPoints": 5,
                "comments": [],
                "history": []
            },
            {
                "id": "PORTAL-301",
                "title": "Exportación de historial de compras a PDF",
                "description": "Generar reporte descargable que liste los cobros mensuales, detalles de facturación y logos de la empresa.",
                "type": IssueType.story,
                "priority": IssuePriority.low,
                "status": IssueStatus.backlog,
                "reporterId": "usr-2",
                "projectId": "proj-1",
                "storyPoints": 5,
                "comments": [],
                "history": []
            },
            {
                "id": "PORTAL-302",
                "title": "Optimización de assets para SEO en buscador principal",
                "description": "Configurar etiquetas rel canonical, compresión Gzip de imágenes en Next.js y metadatos dinámicos OpenGraph.",
                "type": IssueType.task,
                "priority": IssuePriority.low,
                "status": IssueStatus.backlog,
                "reporterId": "usr-2",
                "projectId": "proj-1",
                "storyPoints": 2,
                "comments": [],
                "history": []
            },
            {
                "id": "PORTAL-303",
                "title": "ERROR: Fallo visual en navbar en pantallas Safari antiguas",
                "description": "Los elementos flexibles del menú superior se solapan en versiones de Safari anteriores a la v14 debido a incompatibilidades de flexbox gap.",
                "type": IssueType.bug,
                "priority": IssuePriority.lowest,
                "status": IssueStatus.backlog,
                "reporterId": "usr-4",
                "projectId": "proj-1",
                "storyPoints": 1,
                "severity": BugSeverity.trivial,
                "stepsToReproduce": "Abrir landing con Safari 13.1. Observar colapso horizontal del menú superior.",
                "environment": "Legacy Safari v13.1 on Mac Catalina",
                "comments": [],
                "history": []
            },
            # MOBILE PROJECT
            {
                "id": "MOBILE-101",
                "title": "Configurar entorno base en React Native",
                "description": "Crear configuración de TypeScript, ESLint, Prettier y carpetas para componentes, pantallas y hooks.",
                "type": IssueType.task,
                "priority": IssuePriority.highest,
                "status": IssueStatus.done,
                "assigneeId": "usr-3",
                "reporterId": "usr-2",
                "sprintId": "sprint-3",
                "projectId": "proj-2",
                "storyPoints": 3,
                "comments": [],
                "history": []
            },
            {
                "id": "MOBILE-102",
                "title": "Módulo de geolocalización en segundo plano",
                "description": "Implementar el seguimiento GPS continuo en segundo plano optimizando de manera estricta el uso de la batería del dispositivo.",
                "type": IssueType.story,
                "priority": IssuePriority.high,
                "status": IssueStatus.in_progress,
                "assigneeId": "usr-3",
                "reporterId": "usr-2",
                "sprintId": "sprint-3",
                "projectId": "proj-2",
                "storyPoints": 8,
                "comments": [],
                "history": []
            },
            {
                "id": "MOBILE-103",
                "title": "ERROR: Error de renderizado en mapa de calor",
                "description": "Al cargar múltiples paradas de despacho, el render del mapa en Android lanza error por consumo excesivo de memoria del renderizador WebGL.",
                "type": IssueType.bug,
                "priority": IssuePriority.highest,
                "status": IssueStatus.todo,
                "assigneeId": "usr-3",
                "reporterId": "usr-4",
                "sprintId": "sprint-3",
                "projectId": "proj-2",
                "storyPoints": 5,
                "severity": BugSeverity.critical,
                "stepsToReproduce": "1. Iniciar sesión en un dispositivo Android de rango medio.\n2. Activar la pantalla del mapa con más de 250 entregas programadas.\n3. Esperar 15-20 segundos.\n4. El mapa crasheará con el toast \"Out of memory\".",
                "environment": "Motorola G54, Android 13, Maps SDK v18.0",
                "comments": [],
                "history": []
            }
        ]
        
        for data in issue_data:
            comments_data = data.pop("comments", [])
            history_data = data.pop("history", [])
            
            issue = Issue(**data)
            db.add(issue)
            
            # Add comments
            for comment in comments_data:
                db.add(Comment(**comment, issueId=data["id"]))
            
            # Add history
            for history in history_data:
                # Rename 'from' to 'from_' because 'from' is a reserved keyword
                history_copy = history.copy()
                if "from" in history_copy:
                    history_copy["from_"] = history_copy.pop("from")
                db.add(HistoryLog(**history_copy, issueId=data["id"]))
        
        # Create Audit Logs
        audit_logs = [
            AuditLog(
                id="log-1",
                userId="usr-1",
                userName="Alejandra Admin",
                action="Creación de Proyecto",
                details='Se creó el proyecto "Plataforma Portal Web (PORTAL)" con Sofía Sánchez como líder.',
                timestamp=datetime(2026, 5, 15, 8, 30)
            ),
            AuditLog(
                id="log-2",
                userId="usr-1",
                userName="Alejandra Admin",
                action="Inicio de Sprint",
                details='Se inició el Sprint "Sprint 1: Core de Pagos" con fecha fin 2026-05-29.',
                timestamp=datetime(2026, 5, 15, 9, 10)
            )
        ]
        
        for log in audit_logs:
            db.add(log)
        
        db.commit()
        print("✅ Database initialized successfully!")
        print("\n📋 Default Credentials:")
        print("   Email               | Password    | Role")
        print("   --------------------|-------------|----------------")
        print("   admin@empresa.com   | admin123    | Admin")
        print("   sofia.po@empresa.com| password123 | Product Owner")
        print("   mateo.dev@empresa.com| password123 | Developer")
        print("   valeria.qa@empresa.com| password123 | QA Lead")
        print("\n🚀 Backend API: http://localhost:8000")
        print("📚 API Docs: http://localhost:8000/docs")
        
    finally:
        db.close()

if __name__ == "__main__":
    init_db()
