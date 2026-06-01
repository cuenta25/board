import React, { useState } from 'react';
import { 
  X, AlertCircle, Bookmark, CheckSquare, Plus, Globe, 
  Settings, Code, HelpCircle, Terminal 
} from 'lucide-react';
import { User, Project, Sprint, IssueType, IssuePriority, IssueStatus, BugSeverity, Issue } from '../types';

interface CreateIssueModalProps {
  currentProject: Project;
  users: User[];
  sprints: Sprint[];
  onSave: (issueData: Omit<Issue, 'id' | 'createdAt' | 'updatedAt' | 'comments' | 'history'>) => void;
  onClose: () => void;
}

export default function CreateIssueModal({
  currentProject,
  users,
  sprints,
  onSave,
  onClose
}: CreateIssueModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<IssueType>('story');
  const [priority, setPriority] = useState<IssuePriority>('medium');
  const [status, setStatus] = useState<IssueStatus>('todo');
  const [assigneeId, setAssigneeId] = useState<string>('');
  
  // Sprints matching current project
  const projectSprints = sprints.filter(s => s.projectId === currentProject.id);
  // Default to active sprint if one exists, otherwise empty (backlog)
  const activeSprint = projectSprints.find(s => s.status === 'active');
  const [sprintId, setSprintId] = useState<string>(activeSprint?.id || '');

  const [storyPoints, setStoryPoints] = useState<number | undefined>(undefined);

  // Bug specific
  const [stepsToReproduce, setStepsToReproduce] = useState('');
  const [environment, setEnvironment] = useState('');
  const [severity, setSeverity] = useState<BugSeverity>('minor');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      title,
      description,
      type,
      priority,
      status,
      assigneeId: assigneeId || undefined,
      sprintId: sprintId || undefined,
      projectId: currentProject.id,
      storyPoints,
      reporterId: 'usr-1', // Admin reporter as default
      stepsToReproduce: type === 'bug' ? stepsToReproduce : undefined,
      environment: type === 'bug' ? environment : undefined,
      severity: type === 'bug' ? severity : undefined
    });

    onClose();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-2xs p-4 cursor-default select-none"
      onClick={onClose}
      id="create-issue-modal-overlay"
    >
      <div 
        className="bg-white rounded-2xl shadow-3xl max-w-2xl w-full border border-gray-200 select-text flex flex-col max-h-[90vh] overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center shrink-0">
          <div>
            <h3 className="text-sm font-extrabold text-gray-900 leading-snug">Crear Incidencia Ágil</h3>
            <p className="text-[10px] text-gray-400 mt-0.5 leading-none">Estableciendo ticket en proyecto: <span className="font-bold text-gray-600">{currentProject.name}</span></p>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg p-1.5 transition cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Form scroll container */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-5 text-xs space-y-4">
          
          {/* Issue Type Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-gray-600 mb-1 leading-normal">Tipo de Asunto</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as IssueType)}
                className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-3 py-1.5 font-bold text-gray-750 transition"
              >
                <option value="story">🟢 Historia de Usuario (Story)</option>
                <option value="task">🔵 Tarea Técnica (Task)</option>
                <option value="bug">🔴 Error Técnico / Bug (QA)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-600 mb-1 leading-normal">Sprint de Destino</label>
              <select
                value={sprintId}
                onChange={(e) => setSprintId(e.target.value)}
                className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-3 py-1.5 font-semibold text-gray-750 transition"
              >
                <option value="">📦 Product Backlog (Sin Sprint)</option>
                {projectSprints.map(s => (
                  <option key={s.id} value={s.id}>
                    📅 {s.name} {s.status === 'active' ? '(ACTIVO)' : '(BORRADOR)'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Issue Title */}
          <div>
            <label className="block font-bold text-gray-600 mb-1 leading-normal">Resumen / Título *</label>
            <input
              type="text"
              required
              placeholder="ej: Agregar botón de exportación a PDF en historial"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-3 py-2 font-semibold text-gray-800 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition text-xs"
            />
          </div>

          {/* Issue Description */}
          <div>
            <label className="block font-bold text-gray-600 mb-1">Descripción / Criterio de Aceptación</label>
            <textarea
              rows={4}
              placeholder="Establece los requisitos o pasos técnicos necesarios para cerrar esta incidencia..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded p-3 text-xs text-gray-800 leading-relaxed outline-none focus:border-blue-500 transition"
            />
          </div>

          {/* Grid fields: Assignee, Priority, Estimation */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-gray-600 mb-1">Asignatario Responsable</label>
              <select
                value={assigneeId}
                onChange={(e) => setAssigneeId(e.target.value)}
                className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-3 py-1.5 font-semibold text-gray-700 outline-none"
              >
                <option value="">Sin Asignar</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.role.toUpperCase()})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-600 mb-1">Prioridad Ágil</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as IssuePriority)}
                className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-3 py-1.5 font-bold text-gray-750 outline-none"
              >
                <option value="highest">🚨 Urgente (Highest)</option>
                <option value="high">🟠 Alta (High)</option>
                <option value="medium">🟡 Media (Medium)</option>
                <option value="low">🔵 Baja (Low)</option>
                <option value="lowest">⚪ Muy Baja (Lowest)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-gray-600 mb-1">Puntos de Historia (SP)</label>
              <input
                type="number"
                min={0}
                max={21}
                placeholder="ej: 3, 5 o 8"
                value={storyPoints !== undefined ? storyPoints : ''}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setStoryPoints(isNaN(val) ? undefined : val);
                }}
                className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-3 py-1.5 font-bold text-gray-750 outline-none"
              />
            </div>
          </div>

          {/* Bug technical details (Display if type === bug) */}
          {type === 'bug' && (
            <div className="bg-rose-50/40 rounded-xl border border-rose-150 p-4 space-y-3.5 animate-fadeIn">
              <h4 className="text-xs font-bold text-rose-950 flex items-center gap-1">
                <AlertSquareIcon />
                <span>Campos específicos para reporte de QA (Bugs)</span>
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-rose-800 mb-1 leading-normal">Severidad del Error *</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as BugSeverity)}
                    className="w-full bg-white border border-rose-200 rounded px-3 py-1.5 font-extrabold text-rose-955"
                  >
                    <option value="critical">🚨 Crítico (Bloqueador de despliegue)</option>
                    <option value="major">⚠️ Mayor (Impacto sustancial de UI)</option>
                    <option value="minor">🔹 Menor (Falla cosmética leve)</option>
                    <option value="trivial">⚙️ Trivial (Estilo o faltas leves)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-rose-800 mb-1 leading-normal font-bold">Navegador / Dispositivo / Entorno *</label>
                  <input
                    type="text"
                    required
                    placeholder="ej: Safari 17 en MacOS Sonoma, Backend v1.1"
                    value={environment}
                    onChange={(e) => setEnvironment(e.target.value)}
                    className="w-full bg-white border border-rose-200 rounded px-3 py-1.5 font-medium outline-none text-rose-955 focus:border-rose-450"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-rose-800 mb-1 font-bold">Pasos explicados para reproducir bug *</label>
                <textarea
                  rows={2}
                  required
                  placeholder="ej: 1. Pulsar login, 2. Cancelar rapido, 3. Crash visual..."
                  value={stepsToReproduce}
                  onChange={(e) => setStepsToReproduce(e.target.value)}
                  className="w-full bg-white border border-rose-200 rounded p-2.5 outline-none font-medium text-rose-955 focus:border-rose-450"
                />
              </div>
            </div>
          )}
        </form>

        {/* Modal Footer Controls */}
        <div className="px-5 py-3.5 border-t border-gray-150 bg-gray-50/50 flex justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="hover:bg-gray-100 text-gray-600 font-semibold px-4 py-2 rounded-md transition text-xs"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-5 py-2 rounded-md shadow-xs transition text-xs"
          >
            Confirmar y Crear
          </button>
        </div>
      </div>
    </div>
  );
}

// Inner aesthetic helper
function AlertSquareIcon() {
  return (
    <span className="flex items-center justify-center p-0.5 rounded bg-rose-200 text-rose-700 shrink-0">
      <AlertCircle size={12} />
    </span>
  );
}
