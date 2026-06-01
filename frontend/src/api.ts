const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

interface ApiConfig {
  token?: string;
}

let config: ApiConfig = {
  token: localStorage.getItem('auth_token') || undefined
};

export const setAuthToken = (token: string | undefined) => {
  config.token = token;
  if (token) {
    localStorage.setItem('auth_token', token);
  } else {
    localStorage.removeItem('auth_token');
  }
};

export const getAuthToken = () => config.token;

const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...options.headers
  };
  
  if (config.token) {
    headers['Authorization'] = `Bearer ${config.token}`;
  }
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });
  
  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }
  
  return response.json();
};

export const authAPI = {
  login: (email: string, password: string) =>
    apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),
  register: (userData: any) =>
    apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    }),
  getMe: () => apiRequest('/auth/me')
};

export const usersAPI = {
  getAll: () => apiRequest('/users'),
  getById: (id: string) => apiRequest(`/users/${id}`),
  create: (userData: any) =>
    apiRequest('/users', {
      method: 'POST',
      body: JSON.stringify(userData)
    }),
  update: (id: string, userData: any) =>
    apiRequest(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData)
    }),
  delete: (id: string) =>
    apiRequest(`/users/${id}`, { method: 'DELETE' })
};

export const projectsAPI = {
  getAll: () => apiRequest('/projects'),
  getById: (id: string) => apiRequest(`/projects/${id}`),
  create: (projectData: any) =>
    apiRequest('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData)
    }),
  delete: (id: string) =>
    apiRequest(`/projects/${id}`, { method: 'DELETE' })
};

export const sprintsAPI = {
  getAll: (projectId?: string) => 
    apiRequest(`/sprints${projectId ? `?project_id=${projectId}` : ''}`),
  getById: (id: string) => apiRequest(`/sprints/${id}`),
  create: (sprintData: any) =>
    apiRequest('/sprints', {
      method: 'POST',
      body: JSON.stringify(sprintData)
    }),
  update: (id: string, sprintData: any) =>
    apiRequest(`/sprints/${id}`, {
      method: 'PUT',
      body: JSON.stringify(sprintData)
    }),
  delete: (id: string) =>
    apiRequest(`/sprints/${id}`, { method: 'DELETE' })
};

export const issuesAPI = {
  getAll: (projectId?: string, sprintId?: string) => {
    const params = new URLSearchParams();
    if (projectId) params.append('project_id', projectId);
    if (sprintId) params.append('sprint_id', sprintId);
    return apiRequest(`/issues${params.toString() ? `?${params}` : ''}`);
  },
  getById: (id: string) => apiRequest(`/issues/${id}`),
  create: (issueData: any) =>
    apiRequest('/issues', {
      method: 'POST',
      body: JSON.stringify(issueData)
    }),
  update: (id: string, issueData: any) =>
    apiRequest(`/issues/${id}`, {
      method: 'PUT',
      body: JSON.stringify(issueData)
    }),
  delete: (id: string) =>
    apiRequest(`/issues/${id}`, { method: 'DELETE' })
};

export const auditAPI = {
  getAll: () => apiRequest('/audit'),
  create: (logData: any) =>
    apiRequest('/audit', {
      method: 'POST',
      body: JSON.stringify(logData)
    })
};

export const ganttAPI = {
  getAllBoards: () => apiRequest('/gantt/boards'),
  getBoardById: (boardId: string) => apiRequest(`/gantt/boards/${boardId}`),
  createBoard: (boardData: any) =>
    apiRequest('/gantt/boards', {
      method: 'POST',
      body: JSON.stringify(boardData)
    }),
  updateBoard: (boardId: string, boardData: any) =>
    apiRequest(`/gantt/boards/${boardId}`, {
      method: 'PUT',
      body: JSON.stringify(boardData)
    }),
  deleteBoard: (boardId: string) =>
    apiRequest(`/gantt/boards/${boardId}`, { method: 'DELETE' }),
  getBoardTasks: (boardId: string) => apiRequest(`/gantt/boards/${boardId}/tasks`),
  updateTask: (taskId: string, taskData: any) =>
    apiRequest(`/gantt/tasks/${taskId}`, {
      method: 'PUT',
      body: JSON.stringify(taskData)
    })
};
