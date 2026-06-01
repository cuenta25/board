import React, { useState } from 'react';
import { 
  Plus, Search, ArrowRight, User as UserIcon, CheckCircle2, ChevronUp, ChevronsUp, ChevronsDown, 
  ChevronDown, HelpCircle, AlertCircle, Bookmark, CheckSquare, Filter, ArrowRightLeft, MoveRight
} from 'lucide-react';
import { Issue, IssueStatus, IssuePriority, IssueType, User, Sprint, Project } from '../types';

interface KanbanBoardProps {
  issues: Issue[];
  users: User[];
  projects: Project[];
  sprints: Sprint[];
  currentProject: Project;
  currentUser: User;
  onUpdateIssueStatus: (issueId: string, nextStatus: IssueStatus) => void;
  onSelectIssue: (issue: Issue) => void;
  onOpenCreateModal: () => void;
}

export default function KanbanBoard({
  issues,
  users,
  sprints,
  currentProject,
  currentUser,
  onUpdateIssueStatus,
  onSelectIssue,
  onOpenCreateModal
}: KanbanBoardProps) {
  // Filters state
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedAssignee, setSelectedAssignee] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [draggedIssueId, setDraggedIssueId] = useState<string | null>(null);

  // Find the active sprint for the current project
  const activeSprint = sprints.find(s => s.projectId === currentProject.id && s.status === 'active');

  // Filter issues belonging to active sprint of current project
  const projectSprintIssues = issues.filter(issue => 
    issue.projectId === currentProject.id && 
    issue.sprintId === activeSprint?.id &&
    issue.status !== 'backlog' // Kanban shows todo, progress, review, done
  );

  // Apply filters
  const filteredIssues = projectSprintIssues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchText.toLowerCase()) || 
                          issue.id.toLowerCase().includes(searchText.toLowerCase());
    const matchesType = selectedType === 'all' || issue.type === selectedType;
    const matchesAssignee = selectedAssignee === 'all' || 
                            (selectedAssignee === 'unassigned' && !issue.assigneeId) || 
                            issue.assigneeId === selectedAssignee;
    const matchesPriority = selectedPriority === 'all' || issue.priority === selectedPriority;

    return matchesSearch && matchesType && matchesAssignee && matchesPriority;
  });

  const columns: { id: IssueStatus; title: string; color: string; border: string; bg: string }[] = [
    { id: 'todo', title: 'Por Hacer', color: 'text-gray-600', border: 'border-b-2 border-b-gray-400', bg: 'bg-[#F4F5F7]' },
    { id: 'in_progress', title: 'En Curso', color: 'text-blue-600', border: 'border-b-2 border-b-blue-500', bg: 'bg-[#F4F5F7]' },
    { id: 'in_review', title: 'En Revisión', color: 'text-purple-600', border: 'border-b-2 border-b-purple-500', bg: 'bg-[#F4F5F7]' },
    { id: 'done', title: 'Finalizado', color: 'text-emerald-600', border: 'border-b-2 border-b-emerald-500', bg: 'bg-[#F4F5F7]' }
  ];

  // Helper renderers
  const getPriorityIcon = (priority: IssuePriority) => {
    switch (priority) {
      case 'highest': return <ChevronsUp className="text-red-600 h-4 w-4 shrink-0" title="Urgente" />;
      case 'high': return <ChevronUp className="text-orange-500 h-4 w-4 shrink-0" title="Alta" />;
      case 'medium': return <ChevronUp className="text-amber-500 h-4 w-4 shrink-0 transform rotate-180" title="Media" />; // side-ways or down
      case 'low': return <ChevronDown className="text-blue-500 h-4 w-4 shrink-0" title="Baja" />;
      case 'lowest': return <ChevronsDown className="text-slate-400 h-4 w-4 shrink-0" title="Muy Baja" />;
      default: return <HelpCircle className="text-gray-400 h-4 w-4 shrink-0" />;
    }
  };

  const getTypeIcon = (type: IssueType) => {
    switch (type) {
      case 'story': return <Bookmark className="text-emerald-500 fill-emerald-500 h-4 w-4 shrink-0" title="Historia de Usuario" />;
      case 'task': return <CheckSquare className="text-blue-500 fill-blue-500 h-4 w-4 shrink-0" title="Tarea Técnica" />;
      case 'bug': return <AlertCircle className="text-rose-500 fill-rose-500 h-4 w-4 shrink-0 animate-pulse" title="Error / Bug" />;
      default: return <HelpCircle className="text-gray-400 h-4 w-4 shrink-0" />;
    }
  };

  const getAssigneeAvatar = (assigneeId?: string) => {
    if (!assigneeId) return <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-500 font-semibold" title="Sin asignar"><UserIcon size={10} /></div>;
    const user = users.find(u => u.id === assigneeId);
    if (!user) return <div className="h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-500 font-semibold">?</div>;
    return (
      <img 
        src={user.avatar} 
        alt={user.name} 
        className="h-6 w-6 rounded-full border border-gray-200 object-cover"
        title={`Asignado a: ${user.name}`}
        referrerPolicy="no-referrer"
      />
    );
  };

  // Move options helper
  const getNextStatuses = (current: IssueStatus): IssueStatus[] => {
    const all: IssueStatus[] = ['todo', 'in_progress', 'in_review', 'done'];
    return all.filter(s => s !== current);
  };

  const getStatusLabelInSpanish = (status: IssueStatus) => {
    switch (status) {
      case 'backlog': return 'Backlog';
      case 'todo': return 'Para Hacer';
      case 'in_progress': return 'En Curso';
      case 'in_review': return 'En Revisión';
      case 'done': return 'Finalizado';
    }
  };

  const resetFilters = () => {
    setSearchText('');
    setSelectedType('all');
    setSelectedAssignee('all');
    setSelectedPriority('all');
  };

  return (
    <div className="flex-1 overflow-auto flex flex-col h-full bg-white px-6 py-6" id="kanban-panel">
      {/* Title & Active Sprint details */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-5 shrink-0">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900" id="kanban-board-title">Tablero Kanban</h1>
          {activeSprint ? (
            <div className="flex flex-wrap items-center gap-2.5 mt-1.5 text-xs text-gray-500">
              <span className="font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">{activeSprint.name}</span>
              <span className="hidden md:inline">•</span>
              <span className="font-normal italic max-w-sm truncate" title={activeSprint.goal}>Ancla: "{activeSprint.goal}"</span>
              {activeSprint.endDate && (
                <>
                  <span className="hidden md:inline">•</span>
                  <span>Fin: {new Date(activeSprint.endDate).toLocaleDateString()}</span>
                </>
              )}
            </div>
          ) : (
            <p className="text-xs text-amber-600 bg-amber-50 border border-amber-100 px-3 py-1 rounded-md mt-1.5 inline-flex items-center gap-1.5 font-medium">
              No hay ningún sprint activo en este proyecto. Ve a la sección de "Backlog y Sprints" para iniciar uno.
            </p>
          )}
        </div>
        
        {activeSprint && (
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Métricas:</span>
            <div className="flex items-center gap-1 text-[11px] font-bold">
              <span className="px-2 py-1 rounded bg-gray-100 text-gray-700" title="Por Hacer">
                {projectSprintIssues.filter(i => i.status === 'todo').reduce((acc, curr) => acc + (curr.storyPoints || 0), 0)} SP
              </span>
              <span className="px-2 py-1 rounded bg-blue-100 text-blue-800" title="En Curso">
                {projectSprintIssues.filter(i => i.status === 'in_progress').reduce((acc, curr) => acc + (curr.storyPoints || 0), 0)} SP
              </span>
              <span className="px-2 py-1 rounded bg-purple-100 text-purple-800" title="En Revisión">
                {projectSprintIssues.filter(i => i.status === 'in_review').reduce((acc, curr) => acc + (curr.storyPoints || 0), 0)} SP
              </span>
              <span className="px-2 py-1 rounded bg-emerald-100 text-emerald-800" title="Finalizado">
                {projectSprintIssues.filter(i => i.status === 'done').reduce((acc, curr) => acc + (curr.storyPoints || 0), 0)} SP
              </span>
            </div>
          </div>
        )}
      </div>

      {activeSprint && (
        <>
          {/* Filtering Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-50 border border-gray-200/60 p-3 rounded-lg mb-6 shrink-0 text-xs">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <div className="relative max-w-xs w-full">
                <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar asunto (ej: PORTAL-101)..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-md py-1.5 pl-8 pr-3 text-xs outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition font-medium"
                />
              </div>

              {/* Type Filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-gray-400 font-medium">Tipo:</span>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-white border border-gray-200 rounded-md py-1 px-2 text-xs text-gray-700 font-semibold"
                >
                  <option value="all">Cualquiera</option>
                  <option value="story">Historia (Story)</option>
                  <option value="task">Tarea (Task)</option>
                  <option value="bug">Error (Bug)</option>
                </select>
              </div>

              {/* Assignee Filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-gray-400 font-medium">Asignado:</span>
                <select
                  value={selectedAssignee}
                  onChange={(e) => setSelectedAssignee(e.target.value)}
                  className="bg-white border border-gray-200 rounded-md py-1 px-2 text-xs text-gray-700 font-semibold"
                >
                  <option value="all">Cualquiera</option>
                  <option value="unassigned">Sin Asignar</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
              </div>

              {/* Priority Filter */}
              <div className="flex items-center gap-1.5">
                <span className="text-gray-400 font-medium">Prioridad:</span>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="bg-white border border-gray-200 rounded-md py-1 px-2 text-xs text-gray-700 font-semibold"
                >
                  <option value="all">Todas</option>
                  <option value="highest">Urgente (Highest)</option>
                  <option value="high">Alta (High)</option>
                  <option value="medium">Media (Medium)</option>
                  <option value="low">Baja (Low)</option>
                  <option value="lowest">Muy Baja (Lowest)</option>
                </select>
              </div>

              {(searchText || selectedType !== 'all' || selectedAssignee !== 'all' || selectedPriority !== 'all') && (
                <button
                  onClick={resetFilters}
                  className="text-blue-600 hover:text-blue-800 font-bold hover:underline"
                >
                  Limpiar Filtros
                </button>
              )}
            </div>

            <p className="text-[11px] text-gray-400 font-medium shrink-0">
              Mostrando <strong className="text-gray-700">{filteredIssues.length}</strong> de <strong className="text-gray-700">{projectSprintIssues.length}</strong> tareas
            </p>
          </div>

          {/* Kanban Columns */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 flex-1 items-stretch min-h-0">
            {columns.map((col) => {
              const columnIssues = filteredIssues.filter(issue => issue.status === col.id);
              
              return (
                <div 
                  key={col.id} 
                  className={`flex flex-col rounded-xl border border-gray-200/80 p-3 h-full ${col.bg} ${draggedIssueId ? 'ring-2 ring-blue-200' : ''}`}
                  id={`kanban-column-${col.id}`}
                  onDragOver={(e) => {
                    e.preventDefault();
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (draggedIssueId) {
                      onUpdateIssueStatus(draggedIssueId, col.id);
                      setDraggedIssueId(null);
                    }
                  }}
                >
                  {/* Column Header */}
                  <div className={`border-b-2 ${col.border} pb-2.5 mb-3 flex items-center justify-between`}>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-bold uppercase tracking-wider ${col.color}`}>
                        {col.title}
                      </span>
                      <span className="bg-gray-200/75 text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {columnIssues.length}
                      </span>
                    </div>
                  </div>

                  {/* Column Cards (scrollable scrollbar) */}
                  <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 min-h-[300px]">
                    {columnIssues.length === 0 ? (
                      <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-lg p-6 text-center h-28 text-gray-400/80">
                        <p className="text-xs">Soltar aquí / Sin tareas</p>
                      </div>
                    ) : (
                      columnIssues.map((issue) => (
                        <div
                          key={issue.id}
                          className={`group relative flex flex-col justify-between rounded-lg border border-gray-200 bg-white p-3.5 shadow-xs hover:shadow-md hover:border-blue-400/70 transition cursor-pointer ${draggedIssueId === issue.id ? 'opacity-50' : ''}`}
                          onClick={() => onSelectIssue(issue)}
                          id={`issue-card-${issue.id}`}
                          draggable
                          onDragStart={(e) => {
                            setDraggedIssueId(issue.id);
                            e.dataTransfer.effectAllowed = 'move';
                          }}
                          onDragEnd={() => setDraggedIssueId(null)}
                        >
                          {/* Card Head: Type and id */}
                          <div className="flex items-start justify-between gap-1 mb-2">
                            <div className="flex items-center gap-1.5">
                              {getTypeIcon(issue.type)}
                              <span className="text-[11px] font-bold text-gray-400 tracking-tight group-hover:text-blue-600 transition">{issue.id}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {issue.storyPoints !== undefined && (
                                <span className="bg-slate-100 text-slate-700 text-[10px] font-extrabold h-5 px-1.5 flex items-center justify-center rounded-full" title="Puntos de historia">
                                  {issue.storyPoints}
                                </span>
                              )}
                              {getPriorityIcon(issue.priority)}
                            </div>
                          </div>

                          {/* Card Title */}
                          <p className="text-xs font-semibold text-gray-800 leading-snug grow mb-3.5 line-clamp-2">
                            {issue.title}
                          </p>

                          {/* Card Footer: Assignee & Move-Quick controls */}
                          <div className="flex items-center justify-between pt-1.5 border-t border-gray-50 mt-auto">
                            <div className="flex items-center gap-1.5">
                              {getAssigneeAvatar(issue.assigneeId)}
                              <span className="text-[10px] text-gray-400 font-medium truncate max-w-[80px]">
                                {users.find(u => u.id === issue.assigneeId)?.name.split(' ')[0] || 'Sin asignar'}
                              </span>
                            </div>

                            {/* Rapid Column Shift Selector (Extremely interactive fallback, avoids iframe drag issues) */}
                            <div 
                              className="relative"
                              onClick={(e) => e.stopPropagation()} // Stop opening detail modal when clicking this control
                            >
                              <select
                                value={col.id}
                                onChange={(e) => {
                                  onUpdateIssueStatus(issue.id, e.target.value as IssueStatus);
                                }}
                                className="bg-gray-50 border border-gray-200 rounded px-1.5 py-0.5 text-[9px] font-bold text-gray-500 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 outline-none cursor-pointer transition"
                              >
                                <option value={col.id} disabled>Mover a...</option>
                                {getNextStatuses(col.id).map((st) => (
                                  <option key={st} value={st}>➜ {getStatusLabelInSpanish(st)}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
