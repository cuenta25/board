import { User, Project, Sprint, Issue, AuditLog } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    name: 'Alejandra Admin',
    email: 'admin@empresa.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    color: 'bg-indigo-600'
  },
  {
    id: 'usr-2',
    name: 'Sofía Sánchez',
    email: 'sofia.po@empresa.com',
    role: 'po',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    color: 'bg-rose-500'
  },
  {
    id: 'usr-3',
    name: 'Mateo Mendoza',
    email: 'mateo.dev@empresa.com',
    role: 'dev',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    color: 'bg-emerald-500'
  },
  {
    id: 'usr-4',
    name: 'Valeria Vega',
    email: 'valeria.qa@empresa.com',
    role: 'qa',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    color: 'bg-amber-500'
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Plataforma Portal Web',
    key: 'PORTAL',
    description: 'Rediseño completo de la interfaz de cliente e integración con pasarela de pagos.',
    leadId: 'usr-2'
  },
  {
    id: 'proj-2',
    name: 'Aplicación Móvil iOS/Android',
    key: 'MOBILE',
    description: 'Nueva aplicación nativa en React Native para control de despachos en tiempo real.',
    leadId: 'usr-3'
  }
];

export const INITIAL_SPRINTS: Sprint[] = [
  {
    id: 'sprint-1',
    name: 'Sprint 1: Core de Pagos',
    goal: 'Integrar API de procesamiento de tarjetas y pasarela de cobros en ambiente de prueba.',
    startDate: '2026-05-15',
    endDate: '2026-05-29',
    status: 'active',
    projectId: 'proj-1'
  },
  {
    id: 'sprint-2',
    name: 'Sprint 2: Notificaciones y Perfiles',
    goal: 'Añadir módulo de registro de usuarios, edición de información de cuenta y alertas push.',
    startDate: '2026-05-30',
    endDate: '2026-06-13',
    status: 'not_started',
    projectId: 'proj-1'
  },
  {
    id: 'sprint-3',
    name: 'Sprint 1 Mobile: Estructura Base',
    goal: 'Inicializar repositorios, flujos de navegación, login mockeado y base de datos local sqlite.',
    startDate: '2026-05-18',
    endDate: '2026-06-01',
    status: 'active',
    projectId: 'proj-2'
  }
];

export const INITIAL_ISSUES: Issue[] = [
  // PORTAL SPRINT 1 (Active)
  {
    id: 'PORTAL-101',
    title: 'Integración básica con API de Stripe',
    description: 'Implementar el backend del endpoint /charge para recibir tokens de pago y procesar pagos simples.',
    type: 'story',
    priority: 'highest',
    status: 'in_progress',
    assigneeId: 'usr-3',
    reporterId: 'usr-2',
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    storyPoints: 5,
    createdAt: '2026-05-15T09:00:00Z',
    updatedAt: '2026-05-20T14:30:00Z',
    comments: [
      {
        id: 'c-1',
        issueId: 'PORTAL-101',
        userId: 'usr-3',
        userName: 'Mateo Mendoza',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        content: 'Ya configuré las llaves de prueba en el entorno, pero Stripe lanza ocasionalmente un timeout. Revisaré los KeepAlives.',
        createdAt: '2026-05-19T11:20:00Z'
      },
      {
        id: 'c-2',
        issueId: 'PORTAL-101',
        userId: 'usr-2',
        userName: 'Sofía Sánchez',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        content: 'Excelente, Mateo. Recuerda documentar el webhook para manejar fallos de red asíncronos.',
        createdAt: '2026-05-19T14:40:00Z'
      }
    ],
    history: [
      {
        id: 'h-1',
        issueId: 'PORTAL-101',
        userId: 'usr-2',
        userName: 'Sofía Sánchez',
        field: 'status',
        from: 'todo',
        to: 'in_progress',
        timestamp: '2026-05-16T10:00:00Z'
      }
    ]
  },
  {
    id: 'PORTAL-102',
    title: 'Diseñar el checkout de pago responsivo',
    description: 'Crear la interfaz de usuario para el carrito y el formulario de ingreso de tarjetas, asegurando un diseño limpio y adaptabilidad móvil.',
    type: 'story',
    priority: 'high',
    status: 'in_review',
    assigneeId: 'usr-3',
    reporterId: 'usr-2',
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    storyPoints: 3,
    createdAt: '2026-05-15T09:45:00Z',
    updatedAt: '2026-05-21T16:10:00Z',
    comments: [],
    history: [
      {
        id: 'h-2',
        issueId: 'PORTAL-102',
        userId: 'usr-3',
        userName: 'Mateo Mendoza',
        field: 'status',
        from: 'in_progress',
        to: 'in_review',
        timestamp: '2026-05-21T16:10:00Z'
      }
    ]
  },
  {
    id: 'PORTAL-103',
    title: 'ERROR: El botón de pagar hace doble submit',
    description: 'Al dar doble clic rápido sobre el botón de Confirmar Pago, se gatillan duplicados del cobro en el backend de Stripe.',
    type: 'bug',
    priority: 'highest',
    status: 'todo',
    assigneeId: 'usr-3',
    reporterId: 'usr-4',
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    storyPoints: 2,
    createdAt: '2026-05-18T10:30:00Z',
    updatedAt: '2026-05-18T10:30:00Z',
    comments: [],
    history: [],
    stepsToReproduce: '1. Agregar cualquier producto al carrito.\n2. Ir al checkout e ingresar datos de tarjeta de prueba.\n3. Presionar repetidas veces (doble clic rápido) el botón "Confirmar Pago".\n4. Se creará más de una transacción en el log.',
    environment: 'Chrome 125, macOS, Servidor Backend v1.1.0',
    severity: 'critical'
  },
  {
    id: 'PORTAL-104',
    title: 'Validar códigos de descuento vencidos',
    description: 'Se requiere que cuando un cupón de descuento esté fuera de fecha, el checkout muestre un mensaje de error elegante en lugar de un error 500.',
    type: 'bug',
    priority: 'medium',
    status: 'done',
    assigneeId: 'usr-3',
    reporterId: 'usr-4',
    sprintId: 'sprint-1',
    projectId: 'proj-1',
    storyPoints: 1,
    createdAt: '2026-05-16T11:00:00Z',
    updatedAt: '2026-05-20T17:00:00Z',
    comments: [
      {
        id: 'c-3',
        issueId: 'PORTAL-104',
        userId: 'usr-4',
        userName: 'Valeria Vega',
        userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
        content: 'Listo, validado. Ahora entrega un mensaje descriptivo indicando el vencimiento.',
        createdAt: '2026-05-20T16:50:00Z'
      }
    ],
    history: [
      {
        id: 'h-3',
        issueId: 'PORTAL-104',
        userId: 'usr-3',
        userName: 'Mateo Mendoza',
        field: 'status',
        from: 'in_review',
        to: 'done',
        timestamp: '2026-05-20T17:00:00Z'
      }
    ],
    stepsToReproduce: '1. Ingresar cupón "DESCUENTO2023" en pasarela.\n2. Presionar aplicar.\n3. Se generaba crash del servidor por falta de captura de error null.',
    environment: 'Safari 17, iOS 17',
    severity: 'minor'
  },

  // PORTAL SPRINT 2 (Upcoming/Not started)
  {
    id: 'PORTAL-201',
    title: 'Página de administración de perfiles',
    description: 'Crear vistas para editar nombres, correos electrónicos y cargar fotos de avatar.',
    type: 'story',
    priority: 'medium',
    status: 'todo',
    reporterId: 'usr-2',
    sprintId: 'sprint-2',
    projectId: 'proj-1',
    storyPoints: 3,
    createdAt: '2026-05-22T08:00:00Z',
    updatedAt: '2026-05-22T08:00:00Z',
    comments: [],
    history: []
  },
  {
    id: 'PORTAL-202',
    title: 'Servicio de tokens JWT en cookies secure',
    description: 'Configurar el backend para guardar las credenciales del usuario logueado en una cookie de HttpOnly para incrementar la seguridad.',
    type: 'task',
    priority: 'high',
    status: 'todo',
    reporterId: 'usr-1',
    sprintId: 'sprint-2',
    projectId: 'proj-1',
    storyPoints: 5,
    createdAt: '2026-05-22T08:15:00Z',
    updatedAt: '2026-05-22T08:15:00Z',
    comments: [],
    history: []
  },

  // PORTAL BACKLOG (Unassigned to Sprint)
  {
    id: 'PORTAL-301',
    title: 'Exportación de historial de compras a PDF',
    description: 'Generar reporte descargable que liste los cobros mensuales, detalles de facturación y logos de la empresa.',
    type: 'story',
    priority: 'low',
    status: 'backlog',
    reporterId: 'usr-2',
    projectId: 'proj-1',
    storyPoints: 5,
    createdAt: '2026-05-10T12:00:00Z',
    updatedAt: '2026-05-10T12:00:00Z',
    comments: [],
    history: []
  },
  {
    id: 'PORTAL-302',
    title: 'Optimización de assets para SEO en buscador principal',
    description: 'Configurar etiquetas rel canonical, compresión Gzip de imágenes en Next.js y metadatos dinámicos OpenGraph.',
    type: 'task',
    priority: 'low',
    status: 'backlog',
    reporterId: 'usr-2',
    projectId: 'proj-1',
    storyPoints: 2,
    createdAt: '2026-05-11T13:00:00Z',
    updatedAt: '2026-05-11T13:00:00Z',
    comments: [],
    history: []
  },
  {
    id: 'PORTAL-303',
    title: 'ERROR: Fallo visual en navbar en pantallas Safari antiguas',
    description: 'Los elementos flexibles del menú superior se solapan en versiones de Safari anteriores a la v14 debido a incompatibilidades de flexbox gap.',
    type: 'bug',
    priority: 'lowest',
    status: 'backlog',
    reporterId: 'usr-4',
    projectId: 'proj-1',
    storyPoints: 1,
    createdAt: '2026-05-22T10:45:00Z',
    updatedAt: '2026-05-22T10:45:00Z',
    comments: [],
    history: [],
    stepsToReproduce: 'Abrir landing con Safari 13.1. Observar colapso horizontal del menú superior.',
    environment: 'Legacy Safari v13.1 on Mac Catalina',
    severity: 'trivial'
  },

  // MOBILE PROJECT ISSUES
  {
    id: 'MOBILE-101',
    title: 'Configurar entorno base en React Native',
    description: 'Crear configuración de TypeScript, ESLint, Prettier y carpetas para componentes, pantallas y hooks.',
    type: 'task',
    priority: 'highest',
    status: 'done',
    assigneeId: 'usr-3',
    reporterId: 'usr-2',
    sprintId: 'sprint-3',
    projectId: 'proj-2',
    storyPoints: 3,
    createdAt: '2026-05-18T09:00:00Z',
    updatedAt: '2026-05-20T18:00:00Z',
    comments: [],
    history: []
  },
  {
    id: 'MOBILE-102',
    title: 'Módulo de geolocalización en segundo plano',
    description: 'Implementar el seguimiento GPS continuo en segundo plano optimizando de manera estricta el uso de la batería del dispositivo.',
    type: 'story',
    priority: 'high',
    status: 'in_progress',
    assigneeId: 'usr-3',
    reporterId: 'usr-2',
    sprintId: 'sprint-3',
    projectId: 'proj-2',
    storyPoints: 8,
    createdAt: '2026-05-18T10:00:00Z',
    updatedAt: '2026-05-22T11:00:00Z',
    comments: [],
    history: []
  },
  {
    id: 'MOBILE-103',
    title: 'ERROR: Error de renderizado en mapa de calor',
    description: 'Al cargar múltiples paradas de despacho, el render del mapa en Android lanza error por consumo excesivo de memoria del renderizador WebGL.',
    type: 'bug',
    priority: 'highest',
    status: 'todo',
    assigneeId: 'usr-3',
    reporterId: 'usr-4',
    sprintId: 'sprint-3',
    projectId: 'proj-2',
    storyPoints: 5,
    createdAt: '2026-05-19T17:00:00Z',
    updatedAt: '2026-05-19T17:00:00Z',
    comments: [],
    history: [],
    stepsToReproduce: '1. Iniciar sesión en un dispositivo Android de rango medio.\n2. Activar la pantalla del mapa con más de 250 entregas programadas.\n3. Esperar 15-20 segundos.\n4. El mapa crasheará con el toast "Out of memory".',
    environment: 'Motorola G54, Android 13, Maps SDK v18.0',
    severity: 'critical'
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'log-1',
    userId: 'usr-1',
    userName: 'Alejandra Admin',
    action: 'Creación de Proyecto',
    details: 'Se creó el proyecto "Plataforma Portal Web (PORTAL)" con Sofía Sánchez como líder.',
    timestamp: '2026-05-15T08:30:00Z'
  },
  {
    id: 'log-2',
    userId: 'usr-1',
    userName: 'Alejandra Admin',
    action: 'Inicio de Sprint',
    details: 'Se inició el Sprint "Sprint 1: Core de Pagos" con fecha fin 2026-05-29.',
    timestamp: '2026-05-15T09:10:00Z'
  }
];
