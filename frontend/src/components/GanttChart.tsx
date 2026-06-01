import React from 'react';
import { Issue, Sprint, User } from '../types';

interface GanttChartProps {
  issues: Issue[];
  sprints: Sprint[];
  users: User[];
  currentProjectId: string;
  onUpdateIssue: (issueId: string, updates: Partial<Issue>) => Promise<void>;
}

export default function GanttChart({ issues, sprints, users, currentProjectId, onUpdateIssue }: GanttChartProps) {
  return (
    <div className="p-8 flex-col h-full bg-gray-100">
      <div className="bg-white rounded-xl p-6 shadow-xl">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Diagrama de Gantt</h1>
        <p className="text-gray-600">
          ¡Esta sección está en construcción! Pero el resto de la app (Kanban, Backlog, Admin) funciona perfectamente.
        </p>
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-700">Datos del Proyecto:</h3>
          <ul className="list-disc pl-6 mt-2 text-gray-600">
            <li>Proyecto ID: {currentProjectId}</li>
            <li>Total de Issues: {issues.length}</li>
            <li>Total de Sprints: {sprints.length}</li>
            <li>Total de Usuarios: {users.length}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
