import React, { useState } from 'react';
import { 
  Bug, AlertTriangle, PlayCircle, Layers, ShieldAlert, Monitor, CheckCircle, Flame, 
  ArrowRight, Search, Plus, ThumbsUp, AlertOctagon, HelpCircle
} from 'lucide-react';
import { Issue, BugSeverity, IssueStatus, User, Project } from '../types';

interface BugTrackingViewProps {
  issues: Issue[];
  users: User[];
  currentProject: Project;
  currentUser: User;
  onUpdateIssueStatus: (issueId: string, status: IssueStatus) => void;
  onSelectIssue: (issue: Issue) => void;
  onOpenCreateModal: () => void;
}

export default function BugTrackingView({
  issues,
  users,
  currentProject,
  currentUser,
  onUpdateIssueStatus,
  onSelectIssue,
  onOpenCreateModal
}: BugTrackingViewProps) {
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [searchText, setSearchText] = useState('');

  // Filter only bugs for current project
  const projectBugs = issues.filter(issue => issue.projectId === currentProject.id && issue.type === 'bug');

  // Compute stats
  const totalBugs = projectBugs.length;
  const criticalBugs = projectBugs.filter(b => b.severity === 'critical' && b.status !== 'done').length;
  const majorBugs = projectBugs.filter(b => b.severity === 'major' && b.status !== 'done').length;
  const openBugs = projectBugs.filter(b => b.status !== 'done').length;
  const resolvedBugs = projectBugs.filter(b => b.status === 'done').length;

  const filteredBugs = projectBugs.filter(bug => {
    const matchesSeverity = selectedSeverity === 'all' || bug.severity === selectedSeverity;
    const matchesStatus = selectedStatus === 'all' || 
                          (selectedStatus === 'open' && bug.status !== 'done') ||
                          (selectedStatus === 'resolved' && bug.status === 'done') ||
                          bug.status === selectedStatus;
    const matchesText = bug.title.toLowerCase().includes(searchText.toLowerCase()) ||
                        bug.id.toLowerCase().includes(searchText.toLowerCase()) ||
                        (bug.environment && bug.environment.toLowerCase().includes(searchText.toLowerCase()));
    return matchesSeverity && matchesStatus && matchesText;
  });

  const getSeverityBadge = (severity?: BugSeverity) => {
    switch (severity) {
      case 'critical': 
        return (
          <span className="inline-flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded border border-red-200">
            <Flame size={10} className="text-red-600 animate-bounce" />
            <span>CRÍTICO (Blocker)</span>
          </span>
        );
      case 'major': 
        return (
          <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-850 text-[10px] font-bold px-2 py-0.5 rounded border border-orange-200">
            <AlertTriangle size={10} className="text-orange-600" />
            <span>Mayor</span>
          </span>
        );
      case 'minor': 
        return (
          <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 text-[10px] font-semibold px-2 py-0.5 rounded border border-blue-200">
            <span>Menor</span>
          </span>
        );
      case 'trivial': 
        return (
          <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-500 text-[10px] font-semibold px-2 py-0.5 rounded border border-gray-200">
            <span>Trivial</span>
          </span>
        );
      default: 
        return <span className="bg-gray-100 text-gray-400 text-[10px] px-2 py-0.5 rounded">No especificado</span>;
    }
  };

  const getStatusBadge = (status: IssueStatus) => {
    switch (status) {
      case 'backlog':
        return <span className="bg-slate-100 text-slate-700 font-bold text-[10px] px-2 py-1 rounded border border-slate-200 uppercase">Backlog</span>;
      case 'todo':
        return <span className="bg-gray-100 text-gray-700 font-bold text-[10px] px-2 py-1 rounded border border-gray-200 uppercase">Por Hacer</span>;
      case 'in_progress':
        return <span className="bg-blue-100 text-blue-700 font-bold text-[10px] px-2 py-1 rounded border border-blue-200 uppercase">En Curso</span>;
      case 'in_review':
        return <span className="bg-purple-100 text-purple-700 font-bold text-[10px] px-2 py-1 rounded border border-purple-200 uppercase">En Revisión</span>;
      case 'done':
        return <span className="bg-emerald-100 text-emerald-700 font-extrabold text-[10px] px-2 py-1 rounded border border-emerald-200 uppercase">Resuelto</span>;
    }
  };

  const getAssigneeName = (assigneeId?: string) => {
    if (!assigneeId) return <span className="text-gray-400 italic">No asignado</span>;
    const user = users.find(u => u.id === assigneeId);
    return user ? user.name : <span className="text-gray-400 font-medium">Desconocido</span>;
  };

  const getSeverityPercent = (severity: BugSeverity) => {
    if (totalBugs === 0) return 0;
    const count = projectBugs.filter(b => b.severity === severity).length;
    return Math.round((count / totalBugs) * 100);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-white px-6 py-6" id="bug-tracker-panel">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-6">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900">Módulo Control de Errores</h1>
          <p className="text-xs text-gray-500 mt-1">Monitoreo de incidencias, bloqueo de lanzamientos y reportes de QA en tiempo real.</p>
        </div>

        <button
          onClick={onOpenCreateModal}
          className="flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold px-3 py-2 rounded-md transition cursor-pointer shadow-xs"
        >
          <Bug size={14} />
          <span>Reportar Incidencia (Bug)</span>
        </button>
      </div>

      {/* Grid of stats blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Total Bugs */}
        <div className="rounded-xl border border-gray-200/90 p-4 bg-gray-50/50">
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-[11px] font-bold uppercase tracking-wider">Historial Total</span>
            <Bug size={16} />
          </div>
          <p className="text-2xl font-extrabold text-gray-900 mt-1">{totalBugs}</p>
          <p className="text-[10px] text-gray-400 mt-0.5">Bugs reportados históricamente</p>
        </div>

        {/* Open Bugs */}
        <div className="rounded-xl border border-rose-100 p-4 bg-rose-50/10">
          <div className="flex items-center justify-between text-rose-600">
            <span className="text-[11px] font-bold uppercase tracking-wider text-rose-800">Pendientes (Activos)</span>
            <AlertOctagon size={16} />
          </div>
          <p className="text-2xl font-extrabold text-rose-600 mt-1">{openBugs}</p>
          <div className="flex items-center gap-1.5 text-[10px] text-rose-500 mt-0.5">
            {criticalBugs > 0 && (
              <span className="font-bold bg-rose-100 px-1.5 py-0.2 rounded text-[9px] uppercase animate-pulse">{criticalBugs} Criticos</span>
            )}
            <span>En espera de solución</span>
          </div>
        </div>

        {/* Resolved Bugs */}
        <div className="rounded-xl border border-emerald-100 p-4 bg-emerald-50/15">
          <div className="flex items-center justify-between text-emerald-600">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Cerrados / Resueltos</span>
            <CheckCircle size={16} />
          </div>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">{resolvedBugs}</p>
          <p className="text-[10px] text-emerald-500 mt-0.5">
            Tasa de resolución: {totalBugs > 0 ? Math.round((resolvedBugs / totalBugs) * 100) : 0}%
          </p>
        </div>

        {/* Severity Density Distribution panel */}
        <div className="rounded-xl border border-gray-200 p-4 bg-white flex flex-col justify-between">
          <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">Gravedad de Errores</div>
          <div className="space-y-1.5">
            <div>
              <div className="flex justify-between text-[9px] text-gray-500 font-bold leading-none mb-0.5">
                <span>Critical / Major</span>
                <span className="text-orange-600">{getSeverityPercent('critical') + getSeverityPercent('major')}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1">
                <div 
                  className="bg-orange-500 h-1 rounded-full" 
                  style={{ width: `${getSeverityPercent('critical') + getSeverityPercent('major')}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[9px] text-gray-500 font-bold leading-none mb-0.5">
                <span>Minor / Trivial</span>
                <span className="text-blue-600">{getSeverityPercent('minor') + getSeverityPercent('trivial')}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-1">
                <div 
                  className="bg-blue-500 h-1 rounded-full" 
                  style={{ width: `${getSeverityPercent('minor') + getSeverityPercent('trivial')}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gray-50 border border-gray-200/60 p-3 rounded-lg mb-4 text-xs font-medium">
        <div className="flex flex-wrap items-center gap-3 flex-1">
          {/* Quick search input */}
          <div className="relative max-w-sm w-full">
            <Search size={14} className="absolute left-2.5 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder="Filtrar por título, ID del bug, ambiente..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-md py-1.5 pl-8 pr-3 text-xs outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
            />
          </div>

          {/* Severity selector */}
          <div className="flex items-center gap-1.5">
            <span className="text-gray-400">Gravedad:</span>
            <select
              value={selectedSeverity}
              onChange={(e) => setSelectedSeverity(e.target.value)}
              className="bg-white border border-gray-200 rounded-md py-1 px-2 text-xs font-semibold text-gray-750"
            >
              <option value="all">Todas</option>
              <option value="critical">🚨 Crítico (Blocker)</option>
              <option value="major">⚠️ Mayor</option>
              <option value="minor">🔹 Menor</option>
              <option value="trivial">⚙️ Trivial</option>
            </select>
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-gray-400">Estado:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-white border border-gray-200 rounded-md py-1 px-2 text-xs font-semibold text-gray-750"
            >
              <option value="all">Cualquiera</option>
              <option value="open">Abierto (Pendiente)</option>
              <option value="resolved">Resuelto / Cerrado</option>
              <option value="todo">Por Hacer</option>
              <option value="in_progress">En Curso</option>
              <option value="in_review">En Revisión</option>
            </select>
          </div>
        </div>

        <p className="text-[11px] text-gray-400 uppercase font-bold shrink-0">
          Encontrados: <span className="text-gray-700">{filteredBugs.length}</span> bugs
        </p>
      </div>

      {/* Main Table view of Bugs */}
      {filteredBugs.length === 0 ? (
        <div className="border-2 border-dashed border-gray-200 rounded-xl py-14 text-center text-gray-400 text-xs">
          <Bug className="mx-auto text-gray-300 h-8 w-8 mb-2" />
          <p className="font-bold text-gray-500">Ningún bug coincide con los filtros</p>
          <p className="text-[11px] text-gray-400 mt-0.5">Genera un nuevo reporte haciendo clic en "Reportar Incidencia".</p>
        </div>
      ) : (
        <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-2xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-200 text-gray-500 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4 w-24">ID Bug</th>
                <th className="py-3 px-4 max-w-xs">Título / Incidente</th>
                <th className="py-3 px-4 w-40">Severidad de QA</th>
                <th className="py-3 px-4 w-32">Estado actual</th>
                <th className="py-3 px-4 w-40">Asignatario</th>
                <th className="py-3 px-4 w-48 hidden lg:table-cell">Dispositivo / Entorno</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150">
              {filteredBugs.map((bug) => {
                const hasSteps = !!bug.stepsToReproduce;
                return (
                  <tr 
                    key={bug.id}
                    onClick={() => onSelectIssue(bug)}
                    className="hover:bg-gray-50/60 cursor-pointer transition"
                    id={`bug-row-${bug.id}`}
                  >
                    <td className="py-3 px-4">
                      <span className="font-bold text-gray-400 group-hover:text-blue-600">{bug.id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800 leading-tight hover:text-blue-700">{bug.title}</span>
                        {hasSteps && (
                          <span className="text-[10px] text-rose-500 font-semibold mt-1 inline-flex items-center gap-1 bg-rose-50 self-start px-1.5 py-0.2 rounded">
                            <PlayCircle size={10} />
                            <span>Tiene pasos de reproducción</span>
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {getSeverityBadge(bug.severity)}
                    </td>
                    <td className="py-3 px-4">
                      {getStatusBadge(bug.status)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-700">{getAssigneeName(bug.assigneeId)}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-400 font-normal hidden lg:table-cell truncate max-w-[190px]" title={bug.environment}>
                      <div className="flex items-center gap-1">
                        <Monitor size={12} className="shrink-0 text-slate-400" />
                        <span>{bug.environment || 'No documentado'}</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
