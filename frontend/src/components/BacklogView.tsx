import React, { useState } from 'react';
import { 
  Plus, Calendar, Flag, Layers, Milestone, ChevronDown, ChevronRight, Play, CheckCircle2,
  Bookmark, CheckSquare, AlertCircle, Trash2, Users, FileText, ArrowUpRight
} from 'lucide-react';
import { User, Project, Sprint, Issue, IssueType, IssuePriority } from '../types';

interface BacklogViewProps {
  issues: Issue[];
  users: User[];
  sprints: Sprint[];
  currentProject: Project;
  currentUser: User;
  onCreateSprint: (sprintData: Partial<Sprint>) => void;
  onUpdateSprintStatus: (sprintId: string, status: 'active' | 'completed', moveRemainingTo?: string | 'backlog') => void;
  onUpdateIssueSprint: (issueId: string, sprintId?: string) => void;
  onSelectIssue: (issue: Issue) => void;
  onOpenCreateModal: () => void;
  onDeleteSprint: (sprintId: string) => void;
  onUpdateSprintDetails: (sprintId: string, updates: Partial<Sprint>) => void;
}

export default function BacklogView({
  issues,
  users,
  sprints,
  currentProject,
  currentUser,
  onCreateSprint,
  onUpdateSprintStatus,
  onUpdateIssueSprint,
  onSelectIssue,
  onOpenCreateModal,
  onDeleteSprint,
  onUpdateSprintDetails
}: BacklogViewProps) {
  const [collapsedSprints, setCollapsedSprints] = useState<Record<string, boolean>>({});
  const [showCreateSprintForm, setShowCreateSprintForm] = useState(false);
  const [showCompleteSprintModal, setShowCompleteSprintModal] = useState<string | null>(null);
  const [showStartSprintModal, setShowStartSprintModal] = useState<string | null>(null);
  
  // New Sprint Form State
  const [newSprintName, setNewSprintName] = useState('');
  const [newSprintGoal, setNewSprintGoal] = useState('');

  // Start Sprint Form State
  const [startSprintGoals, setStartSprintGoals] = useState('');
  const [startSprintDuration, setStartSprintDuration] = useState('2'); // weeks

  // Complete Sprint State
  const [completeMoveTarget, setCompleteMoveTarget] = useState<string>('backlog');

  // Filter Sprints and Issues belonging to current project
  const projectSprints = sprints.filter(s => s.projectId === currentProject.id && s.status !== 'completed');
  const projectCompletedSprintsCount = sprints.filter(s => s.projectId === currentProject.id && s.status === 'completed').length;
  
  const backlogIssues = issues.filter(i => i.projectId === currentProject.id && !i.sprintId);

  // Check if active user has planning permissions
  const canManageSprints = currentUser.role === 'admin' || currentUser.role === 'po';

  const toggleCollapse = (sprintId: string) => {
    setCollapsedSprints(prev => ({ ...prev, [sprintId]: !prev[sprintId] }));
  };

  const getTypeIcon = (type: IssueType) => {
    switch (type) {
      case 'story': return <Bookmark className="text-emerald-500 fill-emerald-500 h-4 w-4 shrink-0" title="Historia de usuario" />;
      case 'task': return <CheckSquare className="text-blue-500 fill-blue-500 h-4 w-4 shrink-0" title="Tarea" />;
      case 'bug': return <AlertCircle className="text-rose-500 fill-rose-500 h-4 w-4 shrink-0" title="Error / Bug" />;
    }
  };

  const getPriorityBadgeColor = (priority: IssuePriority) => {
    switch (priority) {
      case 'highest': return 'bg-red-50 text-red-700 border-red-100';
      case 'high': return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'medium': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'low': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'lowest': return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  const handleCreateSprint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSprintName.trim()) return;
    onCreateSprint({
      name: newSprintName,
      goal: newSprintGoal,
      projectId: currentProject.id,
      status: 'not_started'
    });
    setNewSprintName('');
    setNewSprintGoal('');
    setShowCreateSprintForm(false);
  };

  const handleStartSprintSubmit = (sprintId: string) => {
    const today = new Date();
    const endDate = new Date();
    const weeks = parseInt(startSprintDuration);
    endDate.setDate(today.getDate() + (weeks * 7));

    onUpdateSprintDetails(sprintId, {
      goal: startSprintGoals,
      startDate: today.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0]
    });
    onUpdateSprintStatus(sprintId, 'active');
    setShowStartSprintModal(null);
  };

  const hasActiveSprint = projectSprints.some(s => s.status === 'active');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'todo': return <span className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-[10px] font-bold">Por Hacer</span>;
      case 'in_progress': return <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded text-[10px] font-bold">En Curso</span>;
      case 'in_review': return <span className="bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded text-[10px] font-bold">En Revisión</span>;
      case 'done': return <span className="bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded text-[10px] font-bold">Finalizado</span>;
      default: return null;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-white px-6 py-6" id="backlog-panel">
      {/* View Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">Backlog y Sprints</h1>
          <p className="text-xs text-gray-500 mt-1">Estructure metas, agrupe historias de usuario y asigne tareas clave a sprints de desarrollo.</p>
        </div>

        <div className="flex items-center gap-2">
          {canManageSprints ? (
            <button
              onClick={() => setShowCreateSprintForm(!showCreateSprintForm)}
              className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold px-3 py-2 rounded-md transition"
              id="create-sprint-btn"
            >
              <Milestone size={14} />
              <span>Crear Sprint</span>
            </button>
          ) : (
            <div className="text-[11px] text-gray-400 bg-gray-50 border border-gray-200/60 px-3 py-1.5 rounded-md flex items-center gap-1.5">
              <span>Solo Admin/PO pueden crear Sprints</span>
            </div>
          )}
          
          <div className="hidden lg:flex items-center bg-gray-100 rounded-md px-2 py-1 text-xs font-semibold text-gray-500">
            Sprints completados: {projectCompletedSprintsCount}
          </div>
        </div>
      </div>

      {/* Role Warnings (Visual feedback) */}
      {!canManageSprints && (
        <div className="mb-6 p-3.5 bg-yellow-50 border border-yellow-200/75 rounded-lg text-xs text-yellow-800">
          <p className="font-semibold">Modo de Consulta Activo para el Rol Actual</p>
          <p className="mt-0.5 text-yellow-700">Como <strong>{currentUser.name} ({currentUser.role.toUpperCase()})</strong>, puedes consultar el backlog y prioridades, pero la alteración de sprints está restringida a Administradores y Product Owners. Puedes cambiar tu rol en el switcher superior para probar.</p>
        </div>
      )}

      {/* Create Sprint Block Form */}
      {showCreateSprintForm && (
        <div className="mb-6 border border-purple-200 bg-purple-50/20 rounded-xl p-4 animate-fadeIn">
          <h3 className="text-sm font-bold text-purple-950 mb-3 flex items-center gap-1.5">
            <Milestone size={16} className="text-purple-600" />
            <span>Planificar Nuevo Sprint</span>
          </h3>
          <form onSubmit={handleCreateSprint} className="max-w-2xl space-y-3.5 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Nombre del Sprint *</label>
                <input
                  type="text"
                  required
                  placeholder="ej: Sprint 3: Rediseño Navbar"
                  value={newSprintName}
                  onChange={(e) => setNewSprintName(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-semibold text-gray-800 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-1">Meta Principal</label>
                <input
                  type="text"
                  placeholder="ej: Validaciones de formularios e interfaces móviles"
                  value={newSprintGoal}
                  onChange={(e) => setNewSprintGoal(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-semibold text-gray-800 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 pt-1 justify-end">
              <button
                type="button"
                onClick={() => setShowCreateSprintForm(false)}
                className="hover:bg-gray-100 text-gray-600 font-semibold px-3 py-1.5 rounded-md transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-4 py-1.5 rounded-md shadow-xs transition"
              >
                Guardar e Insertar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Sprints Group */}
      <div className="space-y-6">
        {projectSprints.map((sprint) => {
          const sprintIssues = issues.filter(i => i.sprintId === sprint.id);
          const isCollapsed = collapsedSprints[sprint.id];
          const totalPoints = sprintIssues.reduce((acc, curr) => acc + (curr.storyPoints || 0), 0);
          const doneIssues = sprintIssues.filter(i => i.status === 'done');
          const donePoints = doneIssues.reduce((acc, curr) => acc + (curr.storyPoints || 0), 0);

          const otherSprints = projectSprints.filter(s => s.id !== sprint.id);

          return (
            <div 
              key={sprint.id} 
              className={`rounded-xl border ${
                sprint.status === 'active' 
                  ? 'border-blue-200 bg-blue-50/10' 
                  : 'border-gray-200 bg-gray-50/30'
              }`}
            >
              {/* Sprint Header Panel */}
              <div 
                onClick={() => toggleCollapse(sprint.id)}
                className="flex flex-wrap items-center justify-between gap-3 p-4 select-none cursor-pointer hover:bg-gray-50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="text-gray-400">
                    {isCollapsed ? <ChevronRight size={18} /> : <ChevronDown size={18} />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-900 text-sm">{sprint.name}</span>
                      {sprint.status === 'active' ? (
                        <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border border-blue-200">Activo</span>
                      ) : (
                        <span className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border border-gray-200">Borrador</span>
                      )}
                    </div>
                    {sprint.goal && (
                      <p className="text-xs text-gray-400 mt-0.5 font-normal max-w-xl truncate italic">
                        Meta: "{sprint.goal}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3.5" onClick={(e) => e.stopPropagation()}>
                  {/* Sprint stats info */}
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span className="font-semibold text-gray-700">{sprintIssues.length} tareas</span>
                    <span>•</span>
                    <span className="font-semibold text-gray-700" title="Puntos acumulados (Completados / Totales)">
                      {donePoints} / {totalPoints} SP
                    </span>
                  </div>

                  {/* Actions buttons inside context */}
                  {canManageSprints && (
                    <div className="flex items-center gap-1.5">
                      {sprint.status === 'not_started' && (
                        <button
                          onClick={() => {
                            setStartSprintGoals(sprint.goal);
                            setShowStartSprintModal(sprint.id);
                          }}
                          disabled={hasActiveSprint}
                          className={`flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-2.5 py-1.5 rounded transition ${hasActiveSprint ? 'opacity-40 cursor-not-allowed' : ''}`}
                          title={hasActiveSprint ? "Ya existe un sprint activo en curso" : "Iniciar este sprint"}
                        >
                          <Play size={10} className="fill-white" />
                          <span>Iniciar</span>
                        </button>
                      )}

                      {sprint.status === 'active' && (
                        <button
                          onClick={() => {
                            setShowCompleteSprintModal(sprint.id);
                            // Default target: backlog or next sprint if exists
                            const nextSprint = otherSprints.find(s => s.status === 'not_started');
                            setCompleteMoveTarget(nextSprint?.id || 'backlog');
                          }}
                          className="flex items-center gap-1 bg-blue-700 hover:bg-blue-800 text-white text-[11px] font-bold px-2.5 py-1.5 rounded transition"
                        >
                          <CheckCircle2 size={11} />
                          <span>Completar</span>
                        </button>
                      )}

                      <button
                        onClick={() => onDeleteSprint(sprint.id)}
                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded p-1.5 transition"
                        title="Eliminar Sprint"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Sprint Issues List (Expandable) */}
              {!isCollapsed && (
                <div className="border-t border-gray-100 bg-white p-2 space-y-1 rounded-b-xl">
                  {sprintIssues.length === 0 ? (
                    <div className="py-8 text-center text-gray-400 text-xs">
                      No hay tareas planificadas en este sprint. Arrastra o reasigna historias aquí.
                    </div>
                  ) : (
                    sprintIssues.map((issue) => (
                      <div
                        key={issue.id}
                        className="flex flex-col md:flex-row md:items-center justify-between gap-2 border border-gray-100 hover:shadow-2xs rounded-lg p-3 hover:bg-gray-50/50 cursor-pointer transition select-none"
                        onClick={() => onSelectIssue(issue)}
                        id={`backlog-issue-${issue.id}`}
                      >
                        <div className="flex items-center gap-2.5 flex-1 min-w-0">
                          {getTypeIcon(issue.type)}
                          <span className="text-[11px] font-bold text-gray-400 shrink-0 w-20">{issue.id}</span>
                          <span className="text-xs font-semibold text-gray-800 leading-tight truncate flex-1">{issue.title}</span>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 ml-auto" onClick={(e) => e.stopPropagation()}>
                          {/* Priority badge */}
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase ${getPriorityBadgeColor(issue.priority)}`}>
                            {issue.priority}
                          </span>

                          {/* Story Points badge */}
                          {issue.storyPoints !== undefined && (
                            <span className="bg-gray-100 border border-gray-200 text-gray-700 text-[10px] font-extrabold h-5 px-2 flex items-center justify-center rounded-full" title="Puntos de historia">
                              {issue.storyPoints} SP
                            </span>
                          )}

                          {/* Task status */}
                          {getStatusBadge(issue.status)}

                          {/* Dropdown to shift sprint */}
                          <select
                            value={sprint.id}
                            onChange={(e) => {
                              const targetVal = e.target.value === 'backlog' ? undefined : e.target.value;
                              onUpdateIssueSprint(issue.id, targetVal);
                            }}
                            className="bg-white border border-gray-200 rounded px-1.5 py-0.5 text-[10px] text-gray-500 font-semibold cursor-pointer max-w-[110px]"
                          >
                            <option value={sprint.id} disabled>Replanificar</option>
                            <option value="backlog">📦 Al Backlog</option>
                            {otherSprints.map(oth => (
                              <option key={oth.id} value={oth.id}>➜ {oth.name.substring(0, 15)}...</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Start Sprint Modal */}
              {showStartSprintModal === sprint.id && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 cursor-default" onClick={() => setShowStartSprintModal(null)}>
                  <div className="bg-white rounded-xl border border-gray-200 shadow-2xl p-6 max-w-md w-full animate-fadeIn text-xs" onClick={(e) => e.stopPropagation()}>
                    <h3 className="text-sm font-extrabold text-gray-900 mb-1.5">Iniciar Sprint: {sprint.name}</h3>
                    <p className="text-gray-500 mb-4">Configura las fechas iniciales y la meta de iteración para desbloquear el tablero Kanban.</p>
                    
                    <div className="space-y-4 mb-5">
                      <div>
                        <label className="block font-bold text-gray-700 mb-1">Duración habitual</label>
                        <select
                          value={startSprintDuration}
                          onChange={(e) => setStartSprintDuration(e.target.value)}
                          className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-semibold"
                        >
                          <option value="1">1 Semana</option>
                          <option value="2">2 Semanas (Estándar)</option>
                          <option value="3">3 Semanas</option>
                          <option value="4">4 Semanas</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold text-gray-700 mb-1">Meta final de Entrega</label>
                        <textarea
                          rows={3}
                          value={startSprintGoals}
                          onChange={(e) => setStartSprintGoals(e.target.value)}
                          placeholder="ej: Desplegar checkout de tarjetas con validación de seguridad."
                          className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 text-xs">
                      <button
                        onClick={() => setShowStartSprintModal(null)}
                        className="hover:bg-gray-100 text-gray-600 font-semibold px-3 py-1.5 rounded-md transition"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={() => handleStartSprintSubmit(sprint.id)}
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-1.5 rounded-md transition"
                      >
                        Comprometer e Iniciar
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Complete Sprint Modal */}
              {showCompleteSprintModal === sprint.id && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 cursor-default" onClick={() => setShowCompleteSprintModal(null)}>
                  <div className="bg-white rounded-xl border border-gray-200 shadow-2xl p-6 max-w-md w-full animate-fadeIn text-xs" onClick={(e) => e.stopPropagation()}>
                    <h3 className="text-sm font-extrabold text-blue-950 mb-1.5">Completar Sprint: {sprint.name}</h3>
                    
                    {/* Sprint completion analysis */}
                    <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100 mb-4">
                      <p className="font-semibold text-blue-900 mb-1">Resumen del sprint:</p>
                      <ul className="list-disc pl-4 space-y-1 text-gray-600">
                        <li>Tareas resueltas: <strong>{doneIssues.length}</strong> de <strong>{sprintIssues.length}</strong></li>
                        <li>Puntos completados: <strong>{donePoints}</strong> de <strong>{totalPoints} SP</strong></li>
                        <li>Tareas pendientes: <strong>{sprintIssues.length - doneIssues.length}</strong></li>
                      </ul>
                    </div>

                    <div className="mb-5">
                      <label className="block font-bold text-gray-700 mb-1.5">¿Dónde deseas mover las tareas incompletas?</label>
                      <select
                        value={completeMoveTarget}
                        onChange={(e) => setCompleteMoveTarget(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-md px-3 py-1.5 font-semibold text-gray-700"
                      >
                        <option value="backlog">📦 Al Product Backlog general</option>
                        {otherSprints.filter(s => s.status === 'not_started').map(oth => (
                          <option key={oth.id} value={oth.id}>➜ {oth.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex items-center justify-end gap-2 text-xs">
                      <button
                        onClick={() => setShowCompleteSprintModal(null)}
                        className="hover:bg-gray-100 text-gray-600 font-semibold px-3 py-1.5 rounded-md transition"
                      >
                        Cancelar
                      </button>
                      <button
                        onClick={() => {
                          onUpdateSprintStatus(sprint.id, 'completed', completeMoveTarget);
                          setShowCompleteSprintModal(null);
                        }}
                        className="bg-blue-700 hover:bg-blue-800 text-white font-bold px-4 py-1.5 rounded-md transition"
                      >
                        Finalizar e Reubicar Tareas
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* General Product Backlog view */}
      <div className="mt-8">
        <div className="flex items-center justify-between border-b border-gray-100 pb-2 mb-4">
          <div className="flex items-center gap-2">
            <Layers className="text-purple-500 h-5 w-5" />
            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">📦 Backlog General ({backlogIssues.length})</h2>
          </div>
          <button
            onClick={onOpenCreateModal}
            className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1.5"
          >
            <Plus size={14} />
            <span>Crear Asunto</span>
          </button>
        </div>

        {backlogIssues.length === 0 ? (
          <div className="border border-dashed border-gray-200 rounded-xl py-12 text-center text-gray-400 text-xs">
            El backlog de este proyecto está vacío. Todas las tareas han sido planificadas en Sprints o completadas.
          </div>
        ) : (
          <div className="border border-gray-200 rounded-xl bg-white p-2 space-y-1">
            {backlogIssues.map((issue) => (
              <div
                key={issue.id}
                className="flex flex-col md:flex-row md:items-center justify-between gap-2 border border-gray-50 hover:shadow-2xs rounded-lg p-3 hover:bg-gray-55 cursor-pointer transition select-none"
                onClick={() => onSelectIssue(issue)}
                id={`g-backlog-issue-${issue.id}`}
              >
                <div className="flex items-center gap-2.5 flex-1 min-w-0">
                  {getTypeIcon(issue.type)}
                  <span className="text-[11px] font-bold text-gray-400 shrink-0 w-20">{issue.id}</span>
                  <span className="text-xs font-semibold text-gray-800 leading-tight truncate flex-1">{issue.title}</span>
                </div>

                <div className="flex items-center gap-3 shrink-0 ml-auto" onClick={(e) => e.stopPropagation()}>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border uppercase ${getPriorityBadgeColor(issue.priority)}`}>
                    {issue.priority}
                  </span>

                  {issue.storyPoints !== undefined && (
                    <span className="bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-extrabold h-5 px-2 flex items-center justify-center rounded-full">
                      {issue.storyPoints} SP
                    </span>
                  )}

                  {projectSprints.length > 0 && (
                    <select
                      value=""
                      onChange={(e) => {
                        if (e.target.value) {
                          onUpdateIssueSprint(issue.id, e.target.value);
                        }
                      }}
                      className="bg-white border border-gray-200 rounded px-1.5 py-0.5 text-[10px] text-gray-500 font-semibold cursor-pointer max-w-[125px]"
                    >
                      <option value="">Planificar en...</option>
                      {projectSprints.map(spr => (
                        <option key={spr.id} value={spr.id}>📅 {spr.name.substring(0, 16)}...</option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
