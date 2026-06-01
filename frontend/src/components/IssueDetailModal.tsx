import React, { useState } from 'react';
import { Issue, User, Comment, HistoryLog, IssueType, IssuePriority, IssueStatus, BugSeverity } from '../types';
import { 
  X as CloseIcon, MessageCircle, Clock, Trash, Scroll, MonitorStop, ArrowUp, ArrowDown,
  ChevronsUp, ChevronUp, ChevronDown, ChevronsDown, HelpCircle, AlertTriangle
} from 'lucide-react';

interface IssueDetailModalProps {
  issue: Issue;
  users: User[];
  currentUser: User;
  onUpdateIssue: (issue: Issue) => void;
  onClose: () => void;
}

export default function IssueDetailModal({
  issue,
  users,
  currentUser,
  onUpdateIssue,
  onClose
}: IssueDetailModalProps) {
  const [newComment, setNewComment] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'comments' | 'history'>('details');

  // Local editable fields state to handle changes instantly
  const handleFieldChange = (field: string, val: any) => {
    // Record history
    const oldValue = String((issue as any)[field] || 'Ninguno');
    const newValue = String(val || 'Ninguno');

    // Skip redundant updates
    if (oldValue === newValue) return;

    const newHistoryLog: HistoryLog = {
      id: `h-log-${Date.now()}`,
      issueId: issue.id,
      userId: currentUser.id,
      userName: currentUser.name,
      field,
      from: oldValue,
      to: newValue,
      timestamp: new Date().toISOString()
    };

    const updated: Issue = {
      ...issue,
      [field]: val,
      updatedAt: new Date().toISOString(),
      history: [...issue.history, newHistoryLog]
    };

    onUpdateIssue(updated);
  };

  const handleAddCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const added: Comment = {
      id: `comment-${Date.now()}`,
      issueId: issue.id,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: newComment,
      createdAt: new Date().toISOString()
    };

    const updated: Issue = {
      ...issue,
      comments: [...issue.comments, added],
      updatedAt: new Date().toISOString()
    };

    onUpdateIssue(updated);
    setNewComment('');
  };

  const handleDeleteComment = (commentId: string) => {
    const updated: Issue = {
      ...issue,
      comments: issue.comments.filter(c => c.id !== commentId),
      updatedAt: new Date().toISOString()
    };
    onUpdateIssue(updated);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-end bg-black/45 backdrop-blur-2xs p-4 select-none cursor-default"
      onClick={onClose}
      id="issue-detail-root"
    >
      {/* Side Slide-out Drawer Panel */}
      <div 
        className="bg-white h-full max-w-3xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col cursor-default select-text animate-slideLeft border-l border-gray-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header toolbar */}
        <div className="px-5 py-4 border-b border-gray-150 bg-gray-50/50 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="text-[11px] font-bold text-gray-400 bg-gray-200/60 border px-2 py-0.5 rounded">
              {issue.id}
            </span>
            <span className="text-gray-450 text-xs">Asunto de {issue.type.toUpperCase()}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <button 
              onClick={onClose}
              className="text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg p-2 transition cursor-pointer"
            >
              <CloseIcon size={18} />
            </button>
          </div>
        </div>

        {/* Modal Main Grid */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-5 min-h-0">
          
          {/* Left Column: Title, Description, Comments & History tab modules */}
          <div className="md:col-span-3 border-r border-gray-150 flex flex-col p-5 overflow-y-auto space-y-5">
            {/* Title editable */}
            <div>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1">Título del asunto</span>
              <input
                type="text"
                value={issue.title}
                onChange={(e) => handleFieldChange('title', e.target.value)}
                className="w-full text-base font-bold text-gray-900 border border-transparent hover:border-gray-200 focus:border-blue-500 rounded px-2 py-1.5 transition outline-none"
              />
            </div>

            {/* Description editable */}
            <div>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block mb-1.5">Descripción de desarrollo</span>
              <textarea
                rows={5}
                value={issue.description}
                onChange={(e) => handleFieldChange('description', e.target.value)}
                placeholder="Escribe una especificación técnica detallada..."
                className="w-full bg-white border border-gray-200 rounded-lg p-3 text-xs text-gray-800 leading-relaxed outline-none focus:border-blue-500 hover:border-gray-300 transition"
              />
            </div>

            {/* Bug Specific fields (Only if bug type) */}
            {issue.type === 'bug' && (
              <div className="bg-rose-50/30 rounded-xl border border-rose-100 p-4 space-y-4">
                <h4 className="text-xs font-bold text-rose-950 flex items-center gap-1.5 border-b border-rose-100 pb-2">
                  <AlertTriangle size={14} className="text-rose-500" />
                  <span>Bitácora Técnica de QA</span>
                </h4>

                <div className="space-y-3.5 text-xs text-rose-900">
                  <div>
                    <label className="block font-bold text-rose-800 mb-1 leading-none">Pasos para reproducir:</label>
                    <textarea
                      rows={3}
                      value={issue.stepsToReproduce || ''}
                      onChange={(e) => handleFieldChange('stepsToReproduce', e.target.value)}
                      placeholder="1. Ir al checkout...\n2. Pulsar botón..."
                      className="w-full bg-white border border-rose-150 rounded-md p-2.5 outline-none focus:border-rose-400 font-medium text-rose-950"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-rose-800 mb-1 leading-none">Entorno de ejecución / Navegador:</label>
                    <input
                      type="text"
                      value={issue.environment || ''}
                      onChange={(e) => handleFieldChange('environment', e.target.value)}
                      placeholder="ej: iOS 17 - Chrome 125"
                      className="w-full bg-white border border-rose-150 rounded-md px-2.5 py-1.5 outline-none focus:border-rose-400 font-medium text-rose-950"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Sub-tabs system: Comments & History */}
            <div className="pt-3 border-t border-gray-100">
              <div className="flex border-b border-gray-150 mb-4 text-xs font-bold">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 px-3.5 border-b-2 transition ${activeTab === 'details' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  Información Extra
                </button>
                <button
                  onClick={() => setActiveTab('comments')}
                  className={`pb-2 px-3.5 border-b-2 transition flex items-center gap-1.5 ${activeTab === 'comments' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  <MessageCircle size={13} />
                  <span>Comentarios ({issue.comments.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('history')}
                  className={`pb-2 px-3.5 border-b-2 transition flex items-center gap-1.5 ${activeTab === 'history' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
                >
                  <Clock size={13} />
                  <span>Historial ({issue.history.length})</span>
                </button>
              </div>

              {/* Extras/Creation log details info */}
              {activeTab === 'details' && (
                <div className="text-[11px] text-gray-400 font-semibold space-y-2 leading-relaxed bg-slate-50 p-3 rounded-lg">
                  <p>Iniciado el: <span className="text-gray-600">{new Date(issue.createdAt).toLocaleString()}</span></p>
                  <p>Última actualización: <span className="text-gray-600">{new Date(issue.updatedAt).toLocaleString()}</span></p>
                  <p>Reportado por: <span className="text-gray-600">{users.find(u => u.id === issue.reporterId)?.name || 'Desconocido'}</span></p>
                </div>
              )}

              {/* Comments Feed tab */}
              {activeTab === 'comments' && (
                <div className="space-y-4">
                  {/* New comment compose */}
                  <form onSubmit={handleAddCommentSubmit} className="flex gap-2.5 items-start mt-3">
                    <img 
                      src={currentUser.avatar} 
                      alt={currentUser.name} 
                      className="h-7 w-7 rounded-full object-cover border border-gray-200 mt-1 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 text-xs">
                      <textarea
                        rows={2}
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Discutir especificación o código..."
                        className="w-full bg-white border border-gray-200 rounded-lg p-2 outline-none focus:border-blue-500 transition leading-snug"
                      />
                      <div className="flex justify-end mt-1.5">
                        <button
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded-md transition"
                        >
                          Comentar
                        </button>
                      </div>
                    </div>
                  </form>

                  {/* List of comments */}
                  <div className="divide-y divide-gray-100 pr-1 max-h-64 overflow-y-auto">
                    {issue.comments.length === 0 ? (
                      <p className="text-xs text-gray-400 py-4 text-center">No hay discusiones asociadas a este ticket.</p>
                    ) : (
                      issue.comments.map((comment) => (
                        <div key={comment.id} className="py-3 flex gap-2.5 items-start text-xs font-medium">
                          <img 
                            src={comment.userAvatar} 
                            alt={comment.userName} 
                            className="h-7 w-7 rounded-full border object-cover shrink-0 mt-0.5"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1">
                            <div className="flex justify-between items-center mb-0.5">
                              <span className="font-bold text-gray-800">{comment.userName}</span>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] text-gray-400 font-normal">{new Date(comment.createdAt).toLocaleString()}</span>
                                {(comment.userId === currentUser.id || currentUser.role === 'admin') && (
                                  <button
                                    onClick={() => handleDeleteComment(comment.id)}
                                    className="text-gray-300 hover:text-red-500 rounded p-0.5"
                                    title="Eliminar comentario"
                                  >
                                    <Trash size={12} />
                                  </button>
                                )}
                              </div>
                            </div>
                            <p className="text-gray-600 font-normal leading-relaxed">{comment.content}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* History events logs */}
              {activeTab === 'history' && (
                <div className="space-y-3 font-medium text-xs max-h-64 overflow-y-auto">
                  {issue.history.length === 0 ? (
                    <p className="text-xs text-gray-400 py-4 text-center">Este asunto no ha sufrido transiciones de estado.</p>
                  ) : (
                    issue.history.map((log) => (
                      <div key={log.id} className="p-2 border-l-2 border-blue-500 bg-gray-50/50 rounded-r-lg">
                        <p className="text-gray-800 font-semibold mb-0.5">
                          {log.userName} modificó <strong className="text-blue-700">{log.field.toUpperCase()}</strong>:
                        </p>
                        <p className="text-[11px] text-gray-600 font-normal">
                          Antes: <span className="line-through text-red-500">"{log.from}"</span> ➔ Ahora: <span className="text-emerald-600">"{log.to}"</span>
                        </p>
                        <span className="text-[9px] text-gray-400 font-normal ml-auto block text-right">{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Key Attributes & Dropdown parameters */}
          <div className="md:col-span-2 bg-gray-50/70 p-5 space-y-4 overflow-y-auto flex flex-col justify-between shrink-0 text-xs text-gray-750">
            <div className="space-y-4">
              <h3 className="font-bold text-gray-400 uppercase tracking-widest text-[9px] mb-2 border-b pb-1.5">Detalles del Ticket</h3>

              {/* Status Select */}
              <div>
                <label className="block font-bold text-gray-500 mb-1">Estado de Ejecución</label>
                <select
                  value={issue.status}
                  onChange={(e) => handleFieldChange('status', e.target.value as IssueStatus)}
                  className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-2.5 py-1.5 font-bold text-gray-800 outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="backlog">📦 Backlog</option>
                  <option value="todo">📋 Por Hacer</option>
                  <option value="in_progress">⚙️ En Curso</option>
                  <option value="in_review">🔍 En Revisión</option>
                  <option value="done">✅ Finalizado</option>
                </select>
              </div>

              {/* Assignee select */}
              <div>
                <label className="block font-bold text-gray-500 mb-1">Asignatario Técnico</label>
                <select
                  value={issue.assigneeId || ''}
                  onChange={(e) => handleFieldChange('assigneeId', e.target.value || undefined)}
                  className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-2.5 py-1.5 font-bold text-gray-800 outline-none"
                >
                  <option value="">Sin Asignar</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>{u.name} ({u.role.toUpperCase()})</option>
                  ))}
                </select>
              </div>

              {/* Issue Type toggle */}
              <div>
                <label className="block font-bold text-gray-500 mb-1">Tipo de Incidencia</label>
                <select
                  value={issue.type}
                  onChange={(e) => handleFieldChange('type', e.target.value as IssueType)}
                  className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-2.5 py-1.5 font-bold text-gray-800 outline-none"
                >
                  <option value="story">🟢 Historia de Usuario (Story)</option>
                  <option value="task">🔵 Tarea Técnica (Task)</option>
                  <option value="bug">🔴 Error / Bug de QA</option>
                </select>
              </div>

              {/* Issue Priority toggle */}
              <div>
                <label className="block font-bold text-gray-500 mb-1">Prioridad Ágil</label>
                <select
                  value={issue.priority}
                  onChange={(e) => handleFieldChange('priority', e.target.value as IssuePriority)}
                  className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-2.5 py-1.5 font-bold text-gray-850 outline-none"
                >
                  <option value="highest">🚨 Urgente (Highest)</option>
                  <option value="high">🟠 Alta (High)</option>
                  <option value="medium">🟡 Media (Medium)</option>
                  <option value="low">🔵 Baja (Low)</option>
                  <option value="lowest">⚪ Muy Baja (Lowest)</option>
                </select>
              </div>

              {/* Bug Severity (Only show if Bug type) */}
              {issue.type === 'bug' && (
                <div>
                  <label className="block font-bold text-rose-800 mb-1">Severidad del Bug</label>
                  <select
                    value={issue.severity || 'minor'}
                    onChange={(e) => handleFieldChange('severity', e.target.value as BugSeverity)}
                    className="w-full bg-white border border-rose-200 hover:border-rose-300 rounded px-2.5 py-1.5 font-bold text-rose-955 outline-none"
                  >
                    <option value="critical">🚨 Bloqueante / Crítico</option>
                    <option value="major">⚠️ Mayor impacto</option>
                    <option value="minor">🔹 Menor / Funcional</option>
                    <option value="trivial">⚙️ Trivial / Estético</option>
                  </select>
                </div>
              )}

              {/* Story Points estimation */}
              <div>
                <label className="block font-bold text-gray-500 mb-1">Puntos de Historia (Estimation)</label>
                <input
                  type="number"
                  min={0}
                  max={21}
                  placeholder="ej: 3, 5, 8"
                  value={issue.storyPoints !== undefined ? issue.storyPoints : ''}
                  onChange={(e) => {
                    const parsed = parseInt(e.target.value);
                    handleFieldChange('storyPoints', isNaN(parsed) ? undefined : parsed);
                  }}
                  className="w-full bg-white border border-gray-200 hover:border-gray-300 rounded px-2.5 py-1.5 font-bold text-gray-800 outline-none"
                />
              </div>
            </div>

            {/* Quick close button in panel */}
            <div className="pt-4 border-t border-gray-200 text-center text-gray-400 text-[10px] uppercase font-bold">
              Guardado automático local
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
