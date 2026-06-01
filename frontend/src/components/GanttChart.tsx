
import React, { useState } from 'react';
import { ChevronRight, ChevronDown, CheckCircle2, Clock, AlertTriangle, User, Calendar, TrendingUp } from 'lucide-react';

interface Task {
  id: string;
  name: string;
  assignee?: string;
  units?: number;
  priority?: 'Low' | 'Medium' | 'High' | 'Critical';
  start: Date;
  finish: Date;
  percentComplete: number;
  children?: Task[];
  dependencies?: string[];
  isExpanded?: boolean;
}

const demoTasks: Task[] = [
  {
    id: '1',
    name: 'Mi proyecto',
    start: new Date(2024, 3, 29),
    finish: new Date(2024, 4, 24),
    percentComplete: 100,
    isExpanded: true,
    children: [
      {
        id: '1.1',
        name: 'Iniciación',
        start: new Date(2024, 3, 29),
        finish: new Date(2024, 4, 2),
        percentComplete: 100,
        isExpanded: true,
        children: [
          { id: '1.1.1', name: 'Estudio de factibilidad', assignee: 'Sofía PO', start: new Date(2024, 3, 29), finish: new Date(2024, 4, 1), percentComplete: 100, priority: 'High' },
          { id: '1.1.2', name: 'Casos de negocio', assignee: 'Sofía PO', start: new Date(2024, 4, 1), finish: new Date(2024, 4, 2), percentComplete: 100, dependencies: ['1.1.1'], priority: 'Medium' },
        ]
      },
      {
        id: '1.2',
        name: 'Planificación',
        start: new Date(2024, 4, 2),
        finish: new Date(2024, 4, 9),
        percentComplete: 100,
        isExpanded: true,
        children: [
          { id: '1.2.1', name: 'Recopilación de requisitos', assignee: 'Mateo Dev', start: new Date(2024, 4, 2), finish: new Date(2024, 4, 6), percentComplete: 100, dependencies: ['1.1.2'], priority: 'High' },
          { id: '1.2.2', name: 'Planificación de seguridad', assignee: 'Admin', start: new Date(2024, 4, 6), finish: new Date(2024, 4, 7), percentComplete: 100, dependencies: ['1.2.1'], priority: 'High' },
          { id: '1.2.3', name: 'Análisis de requisitos', assignee: 'Mateo Dev', start: new Date(2024, 4, 7), finish: new Date(2024, 4, 9), percentComplete: 100, dependencies: ['1.2.1'], priority: 'Medium' },
        ]
      },
      {
        id: '1.3',
        name: 'Diseño',
        start: new Date(2024, 4, 9),
        finish: new Date(2024, 4, 16),
        percentComplete: 80,
        isExpanded: true,
        children: [
          { id: '1.3.1', name: 'Diseño general', assignee: 'Mateo Dev', start: new Date(2024, 4, 9), finish: new Date(2024, 4, 13), percentComplete: 100, dependencies: ['1.2.3'], priority: 'High' },
          { id: '1.3.2', name: 'Prototipo de concepto', assignee: 'Mateo Dev', start: new Date(2024, 4, 13), finish: new Date(2024, 4, 14), percentComplete: 50, dependencies: ['1.3.1'], priority: 'Medium' },
          { id: '1.3.3', name: 'Especificación técnica', assignee: 'Admin', start: new Date(2024, 4, 14), finish: new Date(2024, 4, 16), percentComplete: 30, dependencies: ['1.3.1'], priority: 'High' },
        ]
      },
      {
        id: '1.4',
        name: 'Desarrollo',
        start: new Date(2024, 4, 16),
        finish: new Date(2024, 4, 21),
        percentComplete: 20,
        isExpanded: true,
        children: [
          { id: '1.4.1', name: 'Planificación de prueba', assignee: 'Valeria QA', start: new Date(2024, 4, 16), finish: new Date(2024, 4, 17), percentComplete: 60, dependencies: ['1.3.3'], priority: 'Medium' },
          { id: '1.4.2', name: 'Planificación de integración', assignee: 'Admin', start: new Date(2024, 4, 17), finish: new Date(2024, 4, 18), percentComplete: 10, dependencies: ['1.4.1'], priority: 'High' },
          { id: '1.4.3', name: 'Documentación', assignee: 'Sofía PO', start: new Date(2024, 4, 18), finish: new Date(2024, 4, 21), percentComplete: 0, dependencies: ['1.4.2'], priority: 'Low' },
        ]
      },
      {
        id: '1.5',
        name: 'Pruebas',
        start: new Date(2024, 4, 21),
        finish: new Date(2024, 4, 24),
        percentComplete: 0,
        isExpanded: false,
        children: [
          { id: '1.5.1', name: 'Pruebas de unidad', assignee: 'Valeria QA', start: new Date(2024, 4, 21), finish: new Date(2024, 4, 22), percentComplete: 0, dependencies: ['1.4.3'], priority: 'High' },
          { id: '1.5.2', name: 'Prueba de funcionamiento', assignee: 'Valeria QA', start: new Date(2024, 4, 22), finish: new Date(2024, 4, 23), percentComplete: 0, dependencies: ['1.5.1'], priority: 'High' },
          { id: '1.5.3', name: 'Prueba de regresión', assignee: 'Valeria QA', start: new Date(2024, 4, 23), finish: new Date(2024, 4, 24), percentComplete: 0, dependencies: ['1.5.2'], priority: 'Medium' },
        ]
      },
      {
        id: '1.6',
        name: 'Lanzamiento',
        start: new Date(2024, 4, 24),
        finish: new Date(2024, 4, 24),
        percentComplete: 0,
        children: [
          { id: '1.6.1', name: 'Pruebas de aceptación del usuario', assignee: 'Valeria QA', start: new Date(2024, 4, 24), finish: new Date(2024, 4, 24), percentComplete: 0, dependencies: ['1.5.3'], priority: 'Critical' },
          { id: '1.6.2', name: 'Despliegue', assignee: 'Admin', start: new Date(2024, 4, 24), finish: new Date(2024, 4, 24), percentComplete: 0, dependencies: ['1.6.1'], priority: 'Critical' },
        ]
      }
    ]
  }
];

const flattenTasks = (tasks: Task[], level: number = 0): (Task & { level: number })[] => {
  let result: (Task & { level: number })[] = [];
  tasks.forEach(task => {
    result.push({ ...task, level });
    if (task.children && task.isExpanded) {
      result = result.concat(flattenTasks(task.children, level + 1));
    }
  });
  return result;
};

const getDateRange = (tasks: Task[]) => {
  let minDate = new Date();
  let maxDate = new Date();
  
  const checkTask = (task: Task) => {
    if (task.start < minDate) minDate = task.start;
    if (task.finish > maxDate) maxDate = task.finish;
    task.children?.forEach(checkTask);
  };
  
  tasks.forEach(checkTask);
  
  const start = new Date(minDate);
  start.setDate(start.getDate() - 2);
  const end = new Date(maxDate);
  end.setDate(end.getDate() + 2);
  
  return { start, end };
};

const isWeekend = (date: Date) => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

const getPriorityColor = (priority?: string) => {
  switch (priority) {
    case 'Critical': return 'bg-red-500';
    case 'High': return 'bg-orange-500';
    case 'Medium': return 'bg-yellow-500';
    case 'Low': return 'bg-blue-500';
    default: return 'bg-gray-400';
  }
};

const getPriorityIcon = (priority?: string) => {
  switch (priority) {
    case 'Critical': return <AlertTriangle className="w-3 h-3 text-white" />;
    case 'High': return <TrendingUp className="w-3 h-3 text-white" />;
    default: return null;
  }
};

export default function GanttChart() {
  const [tasks, setTasks] = useState<Task[]>(demoTasks);
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const { start: rangeStart, end: rangeEnd } = getDateRange(tasks);
  const flatTasks = flattenTasks(tasks);
  
  const today = new Date();
  
  const toggleExpand = (taskId: string, tasks: Task[]): Task[] => {
    return tasks.map(task => {
      if (task.id === taskId) {
        return { ...task, isExpanded: !task.isExpanded };
      }
      if (task.children) {
        return { ...task, children: toggleExpand(taskId, task.children) };
      }
      return task;
    });
  };
  
  const handleToggle = (taskId: string) => {
    setTasks(toggleExpand(taskId, tasks));
  };
  
  const getDaysBetween = (start: Date, end: Date) => {
    const days = [];
    let current = new Date(start);
    while (current <= end) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    return days;
  };
  
  const days = getDaysBetween(rangeStart, rangeEnd);
  const dayWidth = 30;
  
  const getTaskPosition = (task: Task) => {
    const startOffset = (task.start.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24);
    const duration = (task.finish.getTime() - task.start.getTime()) / (1000 * 60 * 60 * 24) + 1;
    return { left: startOffset * dayWidth, width: duration * dayWidth };
  };
  
  const getTodayPosition = () => {
    if (today < rangeStart || today > rangeEnd) return null;
    const offset = (today.getTime() - rangeStart.getTime()) / (1000 * 60 * 60 * 24);
    return offset * dayWidth;
  };
  
  const todayPosition = getTodayPosition();

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Toolbar */}
      <div className="border-b border-gray-300 bg-gradient-to-b from-gray-50 to-gray-100 p-3 flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1 border border-gray-300 rounded bg-white px-2 py-1">
          <button className="p-1 hover:bg-gray-100 rounded">➕ Add</button>
          <div className="w-px h-4 bg-gray-300 mx-1"></div>
          <button className="p-1 hover:bg-gray-100 rounded">✏️ Edit</button>
          <button className="p-1 hover:bg-gray-100 rounded">🗑️ Delete</button>
        </div>
        
        <div className="flex items-center gap-1 border border-gray-300 rounded bg-white px-2 py-1">
          <button className="p-1 hover:bg-gray-100 rounded">👁️ View</button>
          <div className="w-px h-4 bg-gray-300 mx-1"></div>
          <button className="p-1 hover:bg-gray-100 rounded">🔧 Tools</button>
          <div className="w-px h-4 bg-gray-300 mx-1"></div>
          <button className="p-1 hover:bg-gray-100 rounded">🔍 Filter</button>
        </div>
        
        <div className="flex items-center gap-1 border border-gray-300 rounded bg-white px-2 py-1">
          <button className="p-1 hover:bg-gray-100 rounded">🔄 Refresh</button>
          <button className="p-1 hover:bg-gray-100 rounded">↩️ Undo</button>
          <button className="p-1 hover:bg-gray-100 rounded">🔴 Redo</button>
        </div>
        
        <div className="flex items-center gap-1 border border-gray-300 rounded bg-white px-2 py-1">
          <button className="p-1 hover:bg-gray-100 rounded text-xs font-medium">▦ Bar</button>
          <button className="p-1 hover:bg-gray-100 rounded text-xs font-medium">📅 Today</button>
          <button className="p-1 hover:bg-gray-100 rounded text-xs font-medium">Day</button>
          <button className="p-1 hover:bg-gray-100 rounded text-xs font-medium bg-blue-100 text-blue-700">Week</button>
        </div>
        
        <div className="ml-auto flex items-center gap-1">
          <button className="p-1 hover:bg-gray-100 rounded bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium">💾 Save</button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Task List */}
        <div className="flex flex-col border-r border-gray-300">
          <div className="flex border-b border-gray-300 bg-gray-100">
            <div className="w-12 px-2 py-2 text-xs font-semibold text-gray-600 border-r border-gray-300">Task</div>
            <div className="w-48 px-2 py-2 text-xs font-semibold text-gray-600 border-r border-gray-300">Task Name</div>
            <div className="w-24 px-2 py-2 text-xs font-semibold text-gray-600 border-r border-gray-300">Assignee</div>
            <div className="w-16 px-2 py-2 text-xs font-semibold text-gray-600 border-r border-gray-300">Units</div>
            <div className="w-20 px-2 py-2 text-xs font-semibold text-gray-600 border-r border-gray-300">Priority</div>
            <div className="w-24 px-2 py-2 text-xs font-semibold text-gray-600 border-r border-gray-300">Start</div>
            <div className="w-24 px-2 py-2 text-xs font-semibold text-gray-600">Finish</div>
          </div>
          
          <div className="flex-1 overflow-y-auto bg-white">
            {flatTasks.map((task) => (
              <div 
                key={task.id}
                className={`flex border-b border-gray-200 hover:bg-blue-50 cursor-pointer ${selectedTask === task.id ? 'bg-blue-100' : ''}`}
                onClick={() => setSelectedTask(task.id)}
              >
                <div className="w-12 px-2 py-1 border-r border-gray-200 flex items-center">
                  <span className="text-xs text-gray-600 font-mono">{task.id}</span>
                </div>
                <div className="w-48 px-2 py-1 border-r border-gray-200 flex items-center gap-1">
                  <span style={{ paddingLeft: `${task.level * 16}px` }}></span>
                  {task.children && task.children.length > 0 && (
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleToggle(task.id); }}
                      className="hover:bg-gray-200 rounded p-0.5"
                    >
                      {task.isExpanded ? <ChevronDown className="w-3 h-3 text-gray-500" /> : <ChevronRight className="w-3 h-3 text-gray-500" />}
                    </button>
                  )}
                  {task.percentComplete === 100 && <CheckCircle2 className="w-3 h-3 text-green-600 mr-1" />}
                  {task.percentComplete > 0 && task.percentComplete < 100 && <Clock className="w-3 h-3 text-blue-600 mr-1" />}
                  <span className="text-xs truncate">{task.name}</span>
                </div>
                <div className="w-24 px-2 py-1 border-r border-gray-200 flex items-center gap-1">
                  {task.assignee && <User className="w-3 h-3 text-gray-400" />}
                  <span className="text-xs text-gray-600 truncate">{task.assignee || '-'}</span>
                </div>
                <div className="w-16 px-2 py-1 border-r border-gray-200 text-center">
                  <span className="text-xs text-gray-600">{task.units || 100}%</span>
                </div>
                <div className="w-20 px-2 py-1 border-r border-gray-200 flex items-center justify-center">
                  {task.priority && (
                    <div className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)} flex items-center justify-center`}>
                      {getPriorityIcon(task.priority)}
                    </div>
                  )}
                </div>
                <div className="w-24 px-2 py-1 border-r border-gray-200 text-center">
                  <span className="text-xs text-gray-600">
                    {task.start.toLocaleDateString('es-ES', { year: '2-digit', month: '2-digit', day: '2-digit' })}
                  </span>
                </div>
                <div className="w-24 px-2 py-1 text-center">
                  <span className="text-xs text-gray-600">
                    {task.finish.toLocaleDateString('es-ES', { year: '2-digit', month: '2-digit', day: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Timeline Header */}
          <div className="border-b border-gray-300 bg-gray-100">
            <div className="flex">
              {days.map((day, idx) => {
                const isWeekendDay = isWeekend(day);
                return (
                  <div 
                    key={idx}
                    className={`flex-shrink-0 border-l border-gray-200 first:border-l-0 ${isWeekendDay ? 'bg-green-100' : ''}`}
                    style={{ width: dayWidth }}
                  >
                    <div className="text-center text-xs text-gray-600 py-1 font-medium">
                      {day.toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}
                    </div>
                    <div className="text-center text-[10px] text-gray-500 pb-1">
                      {day.toLocaleDateString('es-ES', { weekday: 'short' })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline Rows */}
          <div className="flex-1 overflow-auto relative">
            {todayPosition !== null && (
              <div 
                className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                style={{ left: todayPosition }}
              ></div>
            )}
            
            {flatTasks.map((task) => {
              const pos = getTaskPosition(task);
              return (
                <div 
                  key={task.id}
                  className={`flex border-b border-gray-200 relative ${selectedTask === task.id ? 'bg-blue-50' : ''}`}
                  style={{ height: 28 }}
                >
                  {/* Weekend shading */}
                  {days.map((day, idx) => (
                    isWeekend(day) && (
                      <div
                        key={idx}
                        className="absolute top-0 bottom-0 bg-green-50 opacity-50"
                        style={{ left: idx * dayWidth, width: dayWidth }}
                      />
                    )
                  ))}
                  
                  {/* Task Bar */}
                  <div
                    className={`absolute top-1.5 h-5 rounded-sm flex items-center px-1 cursor-pointer transition-all ${
                      task.percentComplete === 100 ? 'bg-blue-600' : 'bg-blue-500'
                    }`}
                    style={{ left: pos.left, width: pos.width, minWidth: 20 }}
                  >
                    {/* Progress */}
                    {task.percentComplete > 0 && (
                      <div 
                        className="absolute left-0 top-0 bottom-0 bg-blue-700 rounded-sm"
                        style={{ width: `${task.percentComplete}%` }}
                      />
                    )}
                    {/* Task label */}
                    <span className="relative text-[10px] text-white font-medium truncate ml-1">
                      {task.percentComplete}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
