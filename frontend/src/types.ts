export type UserRole = 'admin' | 'po' | 'dev' | 'qa';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  color: string; // Tailwind color class for fallback avatar
}

export interface Project {
  id: string;
  name: string;
  key: string;
  description: string;
  leadId: string;
}

export type SprintStatus = 'not_started' | 'active' | 'completed';

export interface Sprint {
  id: string;
  name: string;
  goal: string;
  startDate?: string;
  endDate?: string;
  status: SprintStatus;
  projectId: string;
}

export type IssueType = 'story' | 'task' | 'bug';
export type IssuePriority = 'highest' | 'high' | 'medium' | 'low' | 'lowest';
export type IssueStatus = 'backlog' | 'todo' | 'in_progress' | 'in_review' | 'done';
export type BugSeverity = 'critical' | 'major' | 'minor' | 'trivial';

export interface Comment {
  id: string;
  issueId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
}

export interface HistoryLog {
  id: string;
  issueId: string;
  userId: string;
  userName: string;
  field: string;
  from: string;
  to: string;
  timestamp: string;
}

export interface Issue {
  id: string; // e.g. "PROJ-1"
  title: string;
  description: string;
  type: IssueType;
  priority: IssuePriority;
  status: IssueStatus;
  assigneeId?: string;
  reporterId: string;
  sprintId?: string; // empty means general Backlog
  projectId: string;
  storyPoints?: number;
  startDate?: string;
  endDate?: string;
  createdAt: string;
  updatedAt: string;
  comments: Comment[];
  history: HistoryLog[];
  dependsOn?: string[]; // Issue IDs that this issue depends on (blockers)
  
  // Bug fields
  stepsToReproduce?: string;
  environment?: string;
  severity?: BugSeverity;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details: string;
  timestamp: string;
}
