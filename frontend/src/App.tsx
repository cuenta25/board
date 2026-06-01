import React, { useState, useEffect } from 'react';
import { User, Project, Sprint, Issue, AuditLog, IssueStatus, IssueType, IssuePriority } from './types';
import Header from './components/Header';
import Sidebar, { SidebarTab } from './components/Sidebar';
import KanbanBoard from './components/KanbanBoard';
import BacklogView from './components/BacklogView';
import BugTrackingView from './components/BugTrackingView';
import AdminPanel from './components/AdminPanel';
import ProfilePage from './components/ProfilePage';
import GanttChart from './components/GanttChart';
import IssueDetailModal from './components/IssueDetailModal';
import CreateIssueModal from './components/CreateIssueModal';
import LoginPage from './components/LoginPage';
import { 
  authAPI, 
  usersAPI, 
  projectsAPI, 
  sprintsAPI, 
  issuesAPI, 
  auditAPI,
  setAuthToken,
  getAuthToken
} from './api';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [sprints, setSprints] = useState<Sprint[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<SidebarTab>('kanban');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [adminMode, setAdminMode] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true);

  // Check for existing authentication on load
  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();
      if (token) {
        try {
          const user = await authAPI.getMe();
          setCurrentUser(user);
          setIsAuthenticated(true);
          await loadAllData();
        } catch (err) {
          setAuthToken(undefined);
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const loadAllData = async () => {
    try {
      const [usersData, projectsData, sprintsData, issuesData, auditData] = await Promise.all([
        usersAPI.getAll(),
        projectsAPI.getAll(),
        sprintsAPI.getAll(),
        issuesAPI.getAll(),
        auditAPI.getAll()
      ]);
      setUsers(usersData);
      setProjects(projectsData);
      setSprints(sprintsData);
      setIssues(issuesData);
      setAuditLogs(auditData);
      if (projectsData.length > 0 && !currentProject) {
        setCurrentProject(projectsData[0]);
      }
    } catch (err) {
      console.error('Error loading data:', err);
    }
  };

  const handleLogin = async (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    await loadAllData();
  };

  const handleLogout = () => {
    setAuthToken(undefined);
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const recordAudit = async (action: string, details: string) => {
    if (!currentUser) return;
    try {
      const newLog = await auditAPI.create({ action, details });
      setAuditLogs(prev => [newLog, ...prev]);
    } catch (err) {
      console.error('Error recording audit log:', err);
    }
  };

  const handleUpdateIssueStatus = async (issueId: string, nextStatus: IssueStatus) => {
    const issue = issues.find(i => i.id === issueId);
    if (!issue || issue.status === nextStatus) return;

    try {
      const updatedIssue = await issuesAPI.update(issueId, { status: nextStatus });
      setIssues(prev => prev.map(i => i.id === issueId ? updatedIssue : i));
      recordAudit(
        'Transición Estado', 
        `Se movió la incidencia ${issueId} de "${issue.status.toUpperCase()}" a "${nextStatus.toUpperCase()}"`
      );
    } catch (err) {
      console.error('Error updating issue status:', err);
    }
  };

  const handleUpdateIssue = async (updatedIssue: Issue) => {
    const oldIssue = issues.find(i => i.id === updatedIssue.id);
    try {
      const savedIssue = await issuesAPI.update(updatedIssue.id, updatedIssue);
      setIssues(prev => prev.map(i => i.id === updatedIssue.id ? savedIssue : i));
      
      if (oldIssue && oldIssue.status !== updatedIssue.status) {
        recordAudit(
          'Transición Estado', 
          `Se cambió el estado del ticket ${updatedIssue.id} a "${updatedIssue.status.toUpperCase()}"`
        );
      } else {
        recordAudit(
          'Edición Incidencia', 
          `Se actualizaron los detalles de la incidencia ${updatedIssue.id}`
        );
      }
    } catch (err) {
      console.error('Error updating issue:', err);
    }
  };

  const handleUpdateIssueSprint = async (issueId: string, targetSprintId?: string) => {
    const issue = issues.find(i => i.id === issueId);
    if (!issue) return;

    try {
      const updatedIssue = await issuesAPI.update(issueId, { sprintId: targetSprintId });
      setIssues(prev => prev.map(i => i.id === issueId ? updatedIssue : i));
      
      const origSprintName = sprints.find(s => s.id === issue.sprintId)?.name || 'Backlog';
      const destSprintName = sprints.find(s => s.id === targetSprintId)?.name || 'Backlog';
      
      recordAudit(
        'Planificación', 
        `Se movió ${issueId} desde "${origSprintName}" hacia "${destSprintName}"`
      );
    } catch (err) {
      console.error('Error updating issue sprint:', err);
    }
  };

  const handleSaveNewIssue = async (issueData: Omit<Issue, 'id' | 'createdAt' | 'updatedAt' | 'comments' | 'history'>) => {
    if (!currentProject) return;
    
    const projectIssues = issues.filter(i => i.projectId === currentProject.id);
    const nextNum = projectIssues.length + 101;
    const newId = `${currentProject.key}-${nextNum}`;

    try {
      const newIssue = await issuesAPI.create({
        ...issueData,
        id: newId,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      setIssues(prev => [...prev, newIssue]);
      recordAudit('Creación Incidencia', `Se dio de alta el ticket ${newId}: "${newIssue.title}"`);
    } catch (err) {
      console.error('Error creating issue:', err);
    }
  };

  const handleCreateSprint = async (sprintData: Partial<Sprint>) => {
    if (!currentProject) return;
    
    try {
      const newSprint = await sprintsAPI.create({
        name: sprintData.name || 'Sprint Sin Nombre',
        goal: sprintData.goal || '',
        status: 'not_started',
        projectId: currentProject.id
      });
      setSprints(prev => [...prev, newSprint]);
      recordAudit('Creación Sprint', `Se añadió el borrador de sprint "${newSprint.name}"`);
    } catch (err) {
      console.error('Error creating sprint:', err);
    }
  };

  const handleUpdateSprintDetails = async (sprintId: string, updates: Partial<Sprint>) => {
    try {
      const updatedSprint = await sprintsAPI.update(sprintId, updates);
      setSprints(prev => prev.map(s => s.id === sprintId ? updatedSprint : s));
    } catch (err) {
      console.error('Error updating sprint:', err);
    }
  };

  const handleUpdateSprintStatus = async (sprintId: string, status: 'active' | 'completed', moveRemainingTo?: string | 'backlog') => {
    try {
      const updatedSprint = await sprintsAPI.update(sprintId, { status });
      setSprints(prev => prev.map(s => s.id === sprintId ? updatedSprint : s));

      const sprintObj = sprints.find(s => s.id === sprintId);
      if (status === 'active') {
        recordAudit('Inicio de Sprint', `Se activó oficialmente el sprint "${sprintObj?.name}"`);
      }

      if (status === 'completed') {
        recordAudit('Cierre de Sprint', `Se completó y archivó el sprint "${sprintObj?.name}"`);
        
        const updatedIssues = await Promise.all(
          issues
            .filter(issue => issue.sprintId === sprintId && issue.status !== 'done')
            .map(issue => issuesAPI.update(issue.id, { 
              sprintId: moveRemainingTo === 'backlog' ? undefined : moveRemainingTo 
            }))
        );
        
        setIssues(prev => {
          const newIssues = [...prev];
          updatedIssues.forEach(updated => {
            const idx = newIssues.findIndex(i => i.id === updated.id);
            if (idx !== -1) newIssues[idx] = updated;
          });
          return newIssues;
        });
      }
    } catch (err) {
      console.error('Error updating sprint status:', err);
    }
  };

  const handleDeleteSprint = async (sprintId: string) => {
    const sprintObj = sprints.find(s => s.id === sprintId);
    try {
      await sprintsAPI.delete(sprintId);
      setSprints(prev => prev.filter(s => s.id !== sprintId));
      
      const updatedIssues = await Promise.all(
        issues
          .filter(issue => issue.sprintId === sprintId)
          .map(issue => issuesAPI.update(issue.id, { sprintId: undefined }))
      );
      
      setIssues(prev => {
        const newIssues = [...prev];
        updatedIssues.forEach(updated => {
          const idx = newIssues.findIndex(i => i.id === updated.id);
          if (idx !== -1) newIssues[idx] = updated;
        });
        return newIssues;
      });
      
      recordAudit('Eliminación Sprint', `Se quitó el sprint borrador "${sprintObj?.name}"`);
    } catch (err) {
      console.error('Error deleting sprint:', err);
    }
  };

  const handleAddUser = async (userData: Omit<User, 'id'>) => {
    try {
      const newUser = await usersAPI.create(userData);
      setUsers(prev => [...prev, newUser]);
      recordAudit('Creación de Usuario', `Se registró al nuevo colaborador "${newUser.name}" con el rol de ${newUser.role.toUpperCase()}`);
    } catch (err) {
      console.error('Error creating user:', err);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    const userObj = users.find(u => u.id === userId);
    try {
      await usersAPI.delete(userId);
      setUsers(prev => prev.filter(u => u.id !== userId));
      recordAudit('Baja de Usuario', `Se removió del sistema al colaborador "${userObj?.name}"`);
    } catch (err) {
      console.error('Error deleting user:', err);
    }
  };

  const handleAddProject = async (projectData: Omit<Project, 'id'>) => {
    try {
      const newProject = await projectsAPI.create(projectData);
      setProjects(prev => [...prev, newProject]);
      setCurrentProject(newProject);
      setActiveTab('backlog');
      recordAudit('Creación de Proyecto', `Se dio de alta el nuevo proyecto ágil "${newProject.name}" con prefijo "${newProject.key}"`);
    } catch (err) {
      console.error('Error creating project:', err);
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    const projObj = projects.find(p => p.id === projectId);
    try {
      await projectsAPI.delete(projectId);
      setProjects(prev => prev.filter(p => p.id !== projectId));
      setSprints(prev => prev.filter(s => s.projectId !== projectId));
      setIssues(prev => prev.filter(i => i.projectId !== projectId));
      
      if (currentProject?.id === projectId && projects.length > 1) {
        setCurrentProject(projects.find(p => p.id !== projectId) || null);
      }
      
      recordAudit('Eliminación Proyecto', `Se eliminó por completo el proyecto "${projObj?.name}" con todos sus sprints e incidencias.`);
    } catch (err) {
      console.error('Error deleting project:', err);
    }
  };

  const handleUpdateUser = (user: User) => {
    setCurrentUser(user);
    setUsers(prev => prev.map(u => u.id === user.id ? user : u));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (!currentProject) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <p className="text-gray-600">No hay proyectos disponibles</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-gray-100 font-sans tracking-normal select-none" id="jira-root-container">
      <Header 
        currentUser={currentUser} 
        users={users} 
        onUserChange={setCurrentUser}
        currentProject={currentProject}
        projects={projects}
        onProjectChange={setCurrentProject}
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
        adminMode={adminMode}
        setAdminMode={setAdminMode}
        onLogout={handleLogout}
      />

      <div className="flex flex-1 overflow-hidden min-h-0 w-full">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          currentUser={currentUser}
          onOpenCreateModal={() => setIsCreateModalOpen(true)}
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        <main className="flex-1 overflow-hidden flex flex-col min-w-0 bg-white" id="main-view-box">
          {activeTab === 'kanban' && (
            <KanbanBoard 
              issues={issues}
              users={users}
              sprints={sprints}
              projects={projects}
              currentProject={currentProject}
              currentUser={currentUser}
              onUpdateIssueStatus={handleUpdateIssueStatus}
              onSelectIssue={setSelectedIssue}
              onOpenCreateModal={() => setIsCreateModalOpen(true)}
            />
          )}

          {activeTab === 'backlog' && (
            <BacklogView 
              issues={issues}
              users={users}
              sprints={sprints}
              currentProject={currentProject}
              currentUser={currentUser}
              onCreateSprint={handleCreateSprint}
              onUpdateSprintStatus={handleUpdateSprintStatus}
              onUpdateSprintDetails={handleUpdateSprintDetails}
              onUpdateIssueSprint={handleUpdateIssueSprint}
              onSelectIssue={setSelectedIssue}
              onOpenCreateModal={() => setIsCreateModalOpen(true)}
              onDeleteSprint={handleDeleteSprint}
            />
          )}

          {activeTab === 'bugs' && (
            <BugTrackingView 
              issues={issues}
              users={users}
              currentProject={currentProject}
              currentUser={currentUser}
              onUpdateIssueStatus={handleUpdateIssueStatus}
              onSelectIssue={setSelectedIssue}
              onOpenCreateModal={() => setIsCreateModalOpen(true)}
            />
          )}

          {activeTab === 'profile' && (
            <ProfilePage 
              currentUser={currentUser}
              onUpdateUser={handleUpdateUser}
            />
          )}

          {activeTab === 'admin' && (
            <AdminPanel 
              users={users}
              projects={projects}
              auditLogs={auditLogs}
              issues={issues}
              sprints={sprints}
              currentProject={currentProject}
              currentUser={currentUser}
              onAddUser={handleAddUser}
              onAddProject={handleAddProject}
              onDeleteUser={handleDeleteUser}
              onDeleteProject={handleDeleteProject}
            />
          )}

          {activeTab === 'gantt' && currentProject && (
            <GanttChart
              issues={issues}
              sprints={sprints}
              users={users}
              currentProjectId={currentProject.id}
              onUpdateIssue={async (issueId, updates) => {
                try {
                  const updated = await issuesAPI.update(issueId, updates);
                  setIssues(prev => prev.map(i => i.id === issueId ? updated : i));
                } catch (err) {
                  console.error('Error updating issue:', err);
                }
              }}
            />
          )}
        </main>
      </div>

      {selectedIssue && (
        <IssueDetailModal 
          issue={selectedIssue}
          users={users}
          currentUser={currentUser}
          onUpdateIssue={handleUpdateIssue}
          onClose={() => setSelectedIssue(null)}
        />
      )}

      {isCreateModalOpen && (
        <CreateIssueModal 
          currentProject={currentProject}
          users={users}
          sprints={sprints}
          onSave={handleSaveNewIssue}
          onClose={() => setIsCreateModalOpen(false)}
        />
      )}
    </div>
  );
}
