import React, { useState } from 'react';
import { Kanban, Search, Bell, Plus, ShieldAlert, Check, ChevronDown, UserCheck, LogOut } from 'lucide-react';
import { User, Project } from '../types';

interface HeaderProps {
  currentUser: User;
  users: User[];
  onUserChange: (user: User) => void;
  currentProject: Project;
  projects: Project[];
  onProjectChange: (project: Project) => void;
  onOpenCreateModal: () => void;
  adminMode: boolean;
  setAdminMode: (mode: boolean) => void;
  onLogout: () => void;
}

export default function Header({
  currentUser,
  users,
  onUserChange,
  currentProject,
  projects,
  onProjectChange,
  onOpenCreateModal,
  adminMode,
  setAdminMode,
  onLogout
}: HeaderProps) {
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [showProjectDropdown, setShowProjectDropdown] = useState(false);

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin': return <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono tracking-wider">Admin</span>;
      case 'po': return <span className="bg-purple-100 text-purple-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono tracking-wider">Product Owner</span>;
      case 'dev': return <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono tracking-wider">Developer</span>;
      case 'qa': return <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded uppercase font-mono tracking-wider">QA Lead</span>;
      default: return null;
    }
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-6 shrink-0 font-sans" id="jira-main-header">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <span className="font-semibold text-gray-400">Proyectos</span>
          <span className="text-gray-300">/</span>
          <div className="relative">
            <button
              onClick={() => setShowProjectDropdown(!showProjectDropdown)}
              className="flex items-center gap-1.5 rounded hover:bg-gray-100 px-2 py-1 transition text-sm font-semibold text-gray-900"
              id="project-selector-btn"
            >
              <span className="bg-blue-100 text-[#0747A6] font-bold px-1.5 py-0.5 rounded text-xs select-none">
                {currentProject.key}
              </span>
              <span className="max-w-[150px] truncate">{currentProject.name}</span>
              <ChevronDown size={14} className="text-gray-400" />
            </button>

            {showProjectDropdown && (
              <div className="absolute left-0 mt-1 w-72 rounded-md border border-gray-200 bg-white p-1.5 shadow-lg z-50 animate-fadeIn">
                <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Cambiar Proyecto</div>
                {projects.map((proj) => (
                  <button
                    key={proj.id}
                    onClick={() => {
                      onProjectChange(proj);
                      setShowProjectDropdown(false);
                    }}
                    className={`flex w-full flex-col items-start gap-0.5 rounded-sm px-3 py-2 text-left hover:bg-[#F4F5F7] transition ${proj.id === currentProject.id ? 'bg-[#F4F5F7]' : 'text-gray-700'}`}
                  >
                    <div className="flex items-center gap-2 w-full">
                      <span className="bg-blue-100 text-[#0747A6] font-bold px-1.5 py-0.5 rounded text-[10px]">{proj.key}</span>
                      <span className="text-xs font-semibold truncate text-[#172B4D]">{proj.name}</span>
                    </div>
                    <span className="text-[10px] text-gray-400 truncate pl-8">{proj.description}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="hidden md:flex items-center gap-1.5 bg-[#0747A6] hover:bg-[#0052CC] text-white text-xs font-bold px-4.5 py-1.5 rounded transition cursor-pointer"
          id="quick-create-issue-btn"
        >
          <Plus size={14} />
          <span>Crear Incidencia</span>
        </button>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenCreateModal}
          className="flex md:hidden items-center justify-center h-8 w-8 bg-[#0747A6] text-white rounded transition"
        >
          <Plus size={16} />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowUserDropdown(!showUserDropdown)}
            className="flex items-center gap-2 px-3 py-1.5 border border-gray-200 rounded hover:bg-[#F4F5F7] bg-white text-xs font-medium text-gray-750 transition"
            id="multi-user-switcher-btn"
          >
            <div className="hidden md:flex items-center gap-2 text-left">
              <span className="font-bold text-[#172B4D] text-xs">{currentUser.name}</span>
              {getRoleBadge(currentUser.role)}
            </div>
            <img
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'}
              alt={currentUser.name}
              className="h-6 w-6 rounded-full border border-gray-200 object-cover shrink-0 ml-1 bg-gray-200"
              referrerPolicy="no-referrer"
            />
            <ChevronDown size={14} className="text-gray-400 hidden md:block" />
          </button>

          {showUserDropdown && (
            <div className="absolute right-0 mt-1 w-80 rounded border border-gray-200 bg-white p-1.5 shadow-lg z-50 animate-fadeIn">
              <div className="px-3 py-2 border-b border-gray-150 text-left">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Cuenta</p>
              </div>
              <div className="py-1 max-h-80 overflow-y-auto">
                {users.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => {
                      onUserChange(user);
                      setShowUserDropdown(false);
                      if (user.role === 'admin') {
                        setAdminMode(true);
                      }
                    }}
                    className={`flex items-center justify-between w-full rounded px-2.5 py-1.5 text-left hover:bg-[#F4F5F7] transition ${user.id === currentUser.id ? 'bg-blue-50/70 text-[#0747A6] font-medium' : 'text-gray-700'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={user.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'}
                        alt={user.name}
                        className="h-7 w-7 rounded-full border object-cover bg-gray-200"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex flex-col">
                        <span className="text-xs font-bold text-[#172B4D]">{user.name}</span>
                        <span className="text-[9px] text-gray-400">{user.email}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {getRoleBadge(user.role)}
                      {user.id === currentUser.id && <Check size={12} className="text-[#0747A6] shrink-0" />}
                    </div>
                  </button>
                ))}
                <div className="border-t border-gray-100 my-1" />
                <button
                  onClick={() => {
                    setShowUserDropdown(false);
                    onLogout();
                  }}
                  className="flex items-center gap-2 w-full rounded px-2.5 py-1.5 text-left hover:bg-[#F4F5F7] transition text-red-600 hover:text-red-700"
                >
                  <LogOut size={14} />
                  <span className="text-xs font-medium">Cerrar Sesión</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
