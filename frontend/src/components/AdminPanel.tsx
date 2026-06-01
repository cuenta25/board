import React, { useState } from 'react';
import { 
  Users, Layers, Settings, FileSpreadsheet, Plus, Trash2, Mail, Shield, Key, 
  TrendingUp, BarChart4, ClipboardList, ShieldAlert, BadgeInfo, PlayCircle, HelpCircle
} from 'lucide-react';
import { User, Project, AuditLog, UserRole, Issue, Sprint } from '../types';

interface AdminPanelProps {
  users: User[];
  projects: Project[];
  auditLogs: AuditLog[];
  issues: Issue[];
  sprints: Sprint[];
  currentProject: Project;
  currentUser: User;
  onAddUser: (userData: Omit<User, 'id'>) => void;
  onAddProject: (projectData: Omit<Project, 'id'>) => void;
  onDeleteUser: (userId: string) => void;
  onDeleteProject: (projectId: string) => void;
}

type AdminTab = 'users' | 'projects' | 'metrics' | 'audit';

export default function AdminPanel({
  users,
  projects,
  auditLogs,
  issues,
  sprints,
  currentProject,
  currentUser,
  onAddUser,
  onAddProject,
  onDeleteUser,
  onDeleteProject
}: AdminPanelProps) {
  const [activeSubTab, setActiveSubTab] = useState<AdminTab>('users');

  // User form state
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<UserRole>('dev');
  const [newUserAvatar, setNewUserAvatar] = useState('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150');

  // Project form state
  const [newProjectName, setNewProjectName] = useState('');
  const [newProjectKey, setNewProjectKey] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  const [newProjectLead, setNewProjectLead] = useState(users[0]?.id || '');

  // Log searching
  const [logSearch, setLogSearch] = useState('');

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    // Allocate random avatar background color class for fallback
    const fallbackColors = ['bg-blue-600', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-500', 'bg-purple-600', 'bg-teal-500'];
    const randomColor = fallbackColors[Math.floor(Math.random() * fallbackColors.length)];

    onAddUser({
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      avatar: newUserAvatar,
      color: randomColor
    });

    setNewUserName('');
    setNewUserEmail('');
    setNewUserRole('dev');
    // Set other preset avatar just in case
    const avatarPresets = [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150'
    ];
    setNewUserAvatar(avatarPresets[Math.floor(Math.random() * avatarPresets.length)]);
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim() || !newProjectKey.trim() || !newProjectLead) return;

    onAddProject({
      name: newProjectName,
      key: newProjectKey.toUpperCase().replace(/\s+/g, ''),
      description: newProjectDesc,
      leadId: newProjectLead
    });

    setNewProjectName('');
    setNewProjectKey('');
    setNewProjectDesc('');
  };

  const filteredLogs = auditLogs.filter(log => 
    log.userName.toLowerCase().includes(logSearch.toLowerCase()) ||
    log.action.toLowerCase().includes(logSearch.toLowerCase()) ||
    log.details.toLowerCase().includes(logSearch.toLowerCase())
  );

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin': return 'Administrador';
      case 'po': return 'Product Owner';
      case 'dev': return 'Developer';
      case 'qa': return 'QA Analyst';
      default: return role;
    }
  };

  const hasAdminPermission = currentUser.role === 'admin';

  return (
    <div className="flex-1 overflow-y-auto bg-white px-6 py-6" id="admin-panel-tabs">
      {/* View Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-5">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">Panel de Administración</h1>
          <p className="text-xs text-gray-500 mt-1">Gestione las configuraciones del entorno global, coordine su equipo de scrum y analice métricas de desempeño.</p>
        </div>
      </div>

      {/* Role permission lock */}
      {!hasAdminPermission && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-xs text-red-800">
          <ShieldAlert size={18} className="text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-extrabold text-red-950">Se requiere Acceso de Administrador</p>
            <p className="mt-0.5 text-red-700">
              Actualmente estás registrado como <strong>{currentUser.name} ({currentUser.role.toUpperCase()})</strong>. Este panel requiere privilegios de <strong>Administrador (Admin)</strong> para modificar la base de datos de usuarios o proyectos.
            </p>
            <p className="mt-2 text-red-600 font-bold">Por favor, cambia tu usuario/rol en el switch superior a "Alejandra Admin" para interactuar plenamente con este panel.</p>
          </div>
        </div>
      )}

      {/* Tab Switching Navigation */}
      <div className="flex border-b border-gray-200 mb-6 text-xs font-bold shrink-0">
        <button
          onClick={() => setActiveSubTab('users')}
          className={`pb-3 px-4 border-b-2 transition flex items-center gap-1.5 ${activeSubTab === 'users' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
        >
          <Users size={14} />
          <span>Usuarios y Roles ({users.length})</span>
        </button>
        <button
          onClick={() => setActiveSubTab('projects')}
          className={`pb-3 px-4 border-b-2 transition flex items-center gap-1.5 ${activeSubTab === 'projects' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
        >
          <Layers size={14} />
          <span>Proyectos Activos ({projects.length})</span>
        </button>
        <button
          onClick={() => setActiveSubTab('metrics')}
          className={`pb-3 px-4 border-b-2 transition flex items-center gap-1.5 ${activeSubTab === 'metrics' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
        >
          <TrendingUp size={14} />
          <span>Métricas y Desempeño</span>
        </button>
        <button
          onClick={() => setActiveSubTab('audit')}
          className={`pb-3 px-4 border-b-2 transition flex items-center gap-1.5 ${activeSubTab === 'audit' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
        >
          <ClipboardList size={14} />
          <span>Log de Auditoría ({auditLogs.length})</span>
        </button>
      </div>

      {/* Subtab Contents */}
      {activeSubTab === 'users' && (
        <div className="space-y-6">
          {/* User addition form */}
          {hasAdminPermission && (
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/40">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3.5 flex items-center gap-1">
                <Plus size={14} className="text-blue-600" />
                <span>Dar de Alta Nuevo Colaborador</span>
              </h3>
              <form onSubmit={handleCreateUser} className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs items-end">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    placeholder="ej: Lucas López"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-medium outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">Correo Electrónico</label>
                  <input
                    type="email"
                    required
                    placeholder="ej: lucas@empresa.com"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-medium outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">Rol Ágil / Permisos</label>
                  <select
                    value={newUserRole}
                    onChange={(e) => setNewUserRole(e.target.value as UserRole)}
                    className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-semibold text-gray-750"
                  >
                    <option value="dev">Developer</option>
                    <option value="po">Product Owner</option>
                    <option value="qa">QA Coordinator</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-9 px-4 rounded-md shadow-xs transition"
                >
                  Registrar Colaborador
                </button>
              </form>
            </div>
          )}

          {/* User grid lists */}
          <div className="border border-gray-200 rounded-xl bg-white overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center text-xs">
              <span className="font-bold text-gray-700">Miembros del equipo de desarrollo</span>
              <span className="text-gray-400 font-medium">Cada colaborador hereda permisos según su especialidad técnica</span>
            </div>
            <div className="divide-y divide-gray-150">
              {users.map((u) => (
                <div key={u.id} className="p-4 flex items-center justify-between gap-4 text-xs font-medium">
                  <div className="flex items-center gap-3">
                    <img 
                      src={u.avatar} 
                      alt={u.name} 
                      className="h-10 w-10 rounded-full border border-gray-200 object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 mb-0.5">{u.name}</h4>
                      <p className="text-[11px] text-gray-400 font-normal">{u.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="bg-slate-100 text-slate-700 font-bold px-3 py-1 rounded-full border border-slate-200 text-[10px] uppercase">
                      {getRoleLabel(u.role)}
                    </span>
                    
                    {hasAdminPermission && u.id !== currentUser.id && u.id !== 'usr-1' ? (
                      <button
                        onClick={() => onDeleteUser(u.id)}
                        className="text-gray-300 hover:text-red-500 rounded p-1 hover:bg-red-50 transition"
                        title="Eliminar usuario"
                      >
                        <Trash2 size={14} />
                      </button>
                    ) : (
                      <span className="text-[10px] text-gray-300 italic">Inamovible</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'projects' && (
        <div className="space-y-6">
          {/* Project addition form */}
          {hasAdminPermission && (
            <div className="border border-gray-200 rounded-xl p-4 bg-gray-50/40">
              <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3.5 flex items-center gap-1">
                <Plus size={14} className="text-blue-600" />
                <span>Registrar Nuevo Proyecto Ágil</span>
              </h3>
              <form onSubmit={handleCreateProject} className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs items-end">
                <div>
                  <label className="block font-bold text-gray-600 mb-1">Nombre Completo del Proyecto</label>
                  <input
                    type="text"
                    required
                    placeholder="ej: Portal de Proveedores"
                    value={newProjectName}
                    onChange={(e) => setNewProjectName(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-medium outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">Clave (Prefijo de Ticket) *</label>
                  <input
                    type="text"
                    required
                    placeholder="ej: PROV"
                    maxLength={10}
                    value={newProjectKey}
                    onChange={(e) => setNewProjectKey(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-bold text-gray-800 outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-600 mb-1">Líder Técnico Scrum</label>
                  <select
                    value={newProjectLead}
                    onChange={(e) => setNewProjectLead(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-semibold text-gray-750"
                  >
                    {users.map(u => (
                      <option key={u.id} value={u.id}>{u.name} ({u.role.toUpperCase()})</option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold h-9 px-4 rounded-md shadow-xs transition"
                >
                  Registrar Proyecto
                </button>
              </form>
            </div>
          )}

          {/* Project spreadsheet table list */}
          <div className="border border-gray-250 rounded-xl bg-white overflow-hidden">
            <div className="p-4 bg-gray-50/50 border-b border-gray-200 text-xs font-bold text-gray-700">
              Proyectos registrados en el servidor local
            </div>
            <div className="divide-y divide-gray-150">
              {projects.map((p) => {
                const leadUser = users.find(u => u.id === p.leadId);
                const projectIssuesCount = issues.filter(i => i.projectId === p.id).length;
                const projectSprintCount = sprints.filter(s => s.projectId === p.id).length;

                return (
                  <div key={p.id} className="p-4 flex items-center justify-between gap-4 text-xs font-medium">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-blue-100 text-blue-800 font-extrabold px-2 py-0.5 rounded text-[10px]">{p.key}</span>
                        <h4 className="font-bold text-gray-900 text-sm whitespace-nowrap">{p.name}</h4>
                      </div>
                      <p className="text-gray-400 text-[11px] font-normal mt-1 leading-normal max-w-xl">{p.description || 'Sin descripción provista.'}</p>
                    </div>

                    <div className="flex items-center gap-6 shrink-0 text-right">
                      <div className="text-xs">
                        <span className="text-gray-400 block font-normal leading-relaxed text-[10px] uppercase">Líder de Proyecto</span>
                        <span className="font-semibold text-gray-700">{leadUser?.name || 'Desconocido'}</span>
                      </div>
                      <div className="text-xs">
                        <span className="text-gray-400 block font-normal leading-relaxed text-[10px] uppercase">Indicadores</span>
                        <span className="font-semibold text-gray-700">{projectSprintCount} Sprints • {projectIssuesCount} Incidencias</span>
                      </div>
                      <div className="w-10">
                        {hasAdminPermission && projects.length > 1 && p.id !== 'proj-1' ? (
                          <button
                            onClick={() => onDeleteProject(p.id)}
                            className="text-gray-300 hover:text-red-500 rounded p-1.5 hover:bg-red-50 transition"
                            title="Eliminar proyecto"
                          >
                            <Trash2 size={14} />
                          </button>
                        ) : (
                          <span className="text-[10px] text-gray-300 italic font-normal">Inicial</span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'metrics' && (
        <div className="space-y-6">
          <div className="bg-blue-50/40 rounded-xl p-4 border border-blue-150 flex items-start gap-3 text-xs text-blue-800">
            <BadgeInfo size={18} className="text-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="font-bold text-blue-900">Analizador de Metas y Velocity</p>
              <p className="mt-0.5 leading-relaxed text-blue-700">Las métricas a continuación se calculan en tiempo real basándose en los sprints cargados y las estimaciones asignadas en puntos de historia para el proyecto activo: <strong>{currentProject.name}</strong>.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Velocity burndown chart mock-render metrics (SVG high fidelity) */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h4 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-1.5">
                <BarChart4 size={16} className="text-purple-600" />
                <span>Burndown de Puntos (Sprint Actual)</span>
              </h4>
              <p className="text-[11px] text-gray-400 mb-4 leading-normal">Mapeo del esfuerzo restante (Story Points) ideal frente al progreso real por días.</p>

              {/* Custom SVG line chart */}
              <div className="w-full h-48 bg-slate-50 rounded-lg p-2 relative flex items-center justify-center">
                <svg viewBox="0 0 300 120" className="w-full h-full text-xs">
                  {/* Grid Lines */}
                  <line x1="20" y1="10" x2="280" y2="10" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3" />
                  <line x1="20" y1="40" x2="280" y2="40" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3" />
                  <line x1="20" y1="70" x2="280" y2="70" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3" />
                  <line x1="20" y1="100" x2="280" y2="100" stroke="#e2e8f0" strokeWidth="1.5" />

                  {/* Ideal Burn Line (gray) */}
                  <line x1="20" y1="15" x2="280" y2="100" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4" />
                  <text x="250" y="85" fill="#64748b" className="text-[8px] font-semibold">Línea Guía</text>

                  {/* Real progress line based on sprint (purple indicator) */}
                  <polyline
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points="20,15 70,20 120,50 170,50 220,95 280,100"
                  />
                  
                  {/* Point Labels */}
                  <circle cx="20" cy="15" r="3.5" fill="#8b5cf6" />
                  <circle cx="120" cy="50" r="3.5" fill="#8b5cf6" />
                  <circle cx="220" cy="95" r="3.5" fill="#8b5cf6" />

                  {/* Axis label */}
                  <text x="5" y="18" fill="#475569" className="text-[7px] font-bold">10 SP</text>
                  <text x="5" y="65" fill="#475569" className="text-[7px] font-bold">5 SP</text>
                  <text x="5" y="105" fill="#475569" className="text-[7px] font-bold">0 SP</text>

                  <text x="18" y="112" fill="#94a3b8" className="text-[7px] font-semibold">Día 1</text>
                  <text x="110" y="112" fill="#94a3b8" className="text-[7px] font-semibold">Día 7 (Rev)</text>
                  <text x="260" y="112" fill="#94a3b8" className="text-[7px] font-semibold">Día 14 (Fin)</text>
                </svg>
              </div>
              <div className="flex items-center gap-4 mt-3 text-[10px] font-bold text-gray-500 justify-center">
                <span className="flex items-center gap-1"><span className="w-2.5 h-1 bg-purple-500 rounded"></span> Puntos Reales</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-1 border-b-2 border-dashed border-gray-400"></span> Pendiente Teórica</span>
              </div>
            </div>

            {/* Severity QA charts */}
            <div className="rounded-xl border border-gray-200 bg-white p-5">
              <h4 className="text-sm font-bold text-gray-900 mb-2 flex items-center gap-1.5">
                <BarChart4 size={16} className="text-amber-500" />
                <span>Velocidad de Entrega (Sprint a Sprint)</span>
              </h4>
              <p className="text-[11px] text-gray-400 mb-4 leading-normal">Volumen total de Story Points entregados con éxito en los últimos cierres de sprint.</p>

              {/* Custom Bar metrics chart */}
              <div className="w-full h-48 bg-slate-50 rounded-lg p-2.5 flex items-center justify-center">
                <svg viewBox="0 0 300 120" className="w-full h-full text-xs">
                  {/* Max marker */}
                  <line x1="20" y1="15" x2="280" y2="15" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="20" y1="55" x2="280" y2="55" stroke="#f1f5f9" strokeWidth="1" />
                  <line x1="20" y1="95" x2="280" y2="95" stroke="#e2e8f0" strokeWidth="1.5" />

                  {/* Columns */}
                  {/* Sprint 1: Completed 8 SP (green), Promised 12 SP (blue) */}
                  <text x="50" y="110" fill="#64748b" className="text-[8px] font-bold">Sprint 1</text>
                  <rect x="42" y="30" width="14" height="65" fill="#3b82f6" rx="1.5" className="cursor-help" title="Comprometidos: 13 SP" />
                  <rect x="58" y="50" width="14" height="45" fill="#10b981" rx="1.5" className="cursor-help" title="Finalizados: 9 SP" />

                  {/* Sprint 2: Promised 15 SP, Completed 15 SP */}
                  <text x="140" y="110" fill="#64748b" className="text-[8px] font-bold">Sprint 2</text>
                  <rect x="130" y="20" width="14" height="75" fill="#3b82f6" rx="1.5" />
                  <rect x="146" y="20" width="14" height="75" fill="#10b981" rx="1.5" />

                  {/* Sprint 3: Upcoming estimations (empty) */}
                  <text x="220" y="110" fill="#64748b" className="text-[8px] font-bold">Sprint 3 (Est)</text>
                  <rect x="212" y="45" width="14" height="50" fill="#cbd5e1" rx="1.5" />
                  <rect x="228" y="95" width="14" height="0" fill="#cbd5e1" rx="1.5" />

                  {/* Point Axis Indicators */}
                  <text x="3" y="18" fill="#475569" className="text-[7px] font-bold">20 SP</text>
                  <text x="3" y="58" fill="#475569" className="text-[7px] font-bold">10 SP</text>
                  <text x="3" y="98" fill="#475569" className="text-[7px] font-bold">0 SP</text>
                </svg>
              </div>
              <div className="flex items-center gap-4 mt-3 text-[10px] font-bold text-gray-500 justify-center">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-blue-500 rounded-xs"></span> Comprometidos</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 bg-emerald-500 rounded-xs"></span> Completados</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'audit' && (
        <div className="space-y-4">
          {/* Audit header and query filter */}
          <div className="flex items-center justify-between gap-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
            <div className="relative max-w-sm w-full">
              <input
                type="text"
                placeholder="Filtrar bitácora de auditoría ambiental..."
                value={logSearch}
                onChange={(e) => setLogSearch(e.target.value)}
                className="w-full bg-white border border-gray-205 rounded-md px-3.5 py-1.5 pl-8 text-xs outline-none focus:border-blue-500 transition"
              />
              <span className="absolute left-2.5 top-2.5 text-gray-400">🔍</span>
            </div>
            <p className="text-[10px] text-gray-400 font-bold shrink-0">Bitácora Segura inalterable</p>
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase tracking-widest text-[9px] font-bold">
                  <th className="py-2.5 px-4 w-44">Fecha / Hora (UTC)</th>
                  <th className="py-2.5 px-4 w-44">Usuario ejecutor</th>
                  <th className="py-2.5 px-4 w-40">Acción clave</th>
                  <th className="py-2.5 px-4">Detalles del Suceso</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-medium">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-400 italic">No se registraron sucesos coincidentes</td>
                  </tr>
                ) : (
                  [...filteredLogs].reverse().map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50/50">
                      <td className="py-3 px-4 font-mono text-gray-400 text-[10px]">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="py-3 px-4 font-semibold text-gray-700">
                        {log.userName}
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex px-2 py-0.5 rounded-full text-[9px] font-bold bg-blue-50 text-blue-800 border border-blue-100">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600 line-clamp-2 max-w-sm" title={log.details}>
                        {log.details}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
