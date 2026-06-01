import React from 'react';
import { Kanban, Layers, Bug, Settings, ShieldCheck, UserCircle, Calendar } from 'lucide-react';
import { User } from '../types';

export type SidebarTab = 'kanban' | 'backlog' | 'bugs' | 'admin' | 'profile' | 'gantt';

interface SidebarProps {
  activeTab: SidebarTab;
  setActiveTab: (tab: SidebarTab) => void;
  currentUser: User;
  onOpenCreateModal: () => void;
  isCollapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  currentUser,
  onOpenCreateModal,
  isCollapsed,
  onToggle
}: SidebarProps) {
  const menuItems = [
    {
      id: 'kanban' as SidebarTab,
      label: 'Tablero Kanban',
      desc: 'Seguimiento visual',
      icon: <Kanban size={16} />
    },
    {
      id: 'backlog' as SidebarTab,
      label: 'Backlog y Sprints',
      desc: 'Planificación ágil',
      icon: <Layers size={16} />
    },
    {
      id: 'bugs' as SidebarTab,
      label: 'Control de Errores',
      desc: 'Seguimiento de incidencias',
      icon: <Bug size={16} />
    },
    {
      id: 'gantt' as SidebarTab,
      label: 'Diagrama de Gantt',
      desc: 'Cronograma del proyecto',
      icon: <Calendar size={16} />
    },
    {
      id: 'profile' as SidebarTab,
      label: 'Mi Perfil',
      desc: 'Configuración personal',
      icon: <UserCircle size={16} />
    },
    {
      id: 'admin' as SidebarTab,
      label: 'Administración',
      desc: 'Configuración general',
      icon: <Settings size={16} />
    }
  ];

  return (
    <aside 
      className={`bg-[#0747A6] text-white flex flex-col h-full shrink-0 select-none pb-4 font-sans border-r border-[#003380] transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`} 
      id="jira-sidebar"
    >
      {/* Brand area from AgileFlow design */}
      <div className={`flex items-center border-b border-[#053275] ${isCollapsed ? 'p-3 justify-center' : 'p-5 gap-3'}`}>
        <button onClick={onToggle} className="hover:bg-white/10 p-1.5 rounded transition-colors">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <div className="w-5 h-5 border-t-4 border-l-4 border-[#0747A6]"></div>
          </div>
        </button>
        {!isCollapsed && (
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight leading-tight">AgileFlow</span>
            <span className="text-[10px] text-blue-200 tracking-wider uppercase font-semibold leading-none">Jira Workspace</span>
          </div>
        )}
      </div>

      {/* Sidebar Navigation */}
      <div className="flex-1 py-6 overflow-y-auto">
        {!isCollapsed && (
          <div className="mb-3 px-3">
            <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest leading-none">Vistas del Sistema</p>
          </div>
        )}

        <nav className={`space-y-1.5 ${isCollapsed ? 'px-2' : 'px-3'}`}>
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex w-full items-center rounded py-2.5 text-left transition-all ${
                  isActive
                    ? 'bg-white/15 text-white font-semibold border-l-4 border-white'
                    : 'text-blue-100 hover:bg-white/10 hover:text-white border-l-4 border-transparent'
                } ${isCollapsed ? 'justify-center px-0' : 'gap-3.5 px-3'}`}
                id={`sidebar-tab-${item.id}`}
                title={item.label}
              >
                <div className={`p-1.5 rounded bg-white/10 ${isActive ? 'bg-white/20' : ''}`}>
                  {item.icon}
                </div>
                {!isCollapsed && (
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold leading-tight">{item.label}</span>
                    <span className="text-[10px] text-blue-200/70 font-normal leading-normal">{item.desc}</span>
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Context & Role Guide */}
      {!isCollapsed && (
        <div className="mx-3 mt-auto">
          <div className="rounded-lg bg-white/10 border border-white/10 p-3.5">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={14} className="text-blue-200 shrink-0" />
              <span className="text-[10px] font-bold text-blue-100 uppercase tracking-wider leading-none">Usuario Conectado</span>
            </div>
            <p className="text-xs font-bold text-white mb-1 truncate">{currentUser.name}</p>
            <p className="text-[10px] text-blue-100/80 leading-relaxed">
              {currentUser.role === 'admin' && 'Acceso total. Elige un rol con el selector de arriba para alternar permisos.'}
              {currentUser.role === 'po' && 'Product Owner. Orientado a meta sprint y priorización de backlog.'}
              {currentUser.role === 'dev' && 'Developer. Permisos para transicionar estados, tiempos y comentarios.'}
              {currentUser.role === 'qa' && 'Líder QA. Orientado a reporte de fallos y control de severidades.'}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
