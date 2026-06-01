from pydantic import BaseModel, field_validator, Field
from datetime import datetime
from typing import Optional, List
from .models import UserRole, SprintStatus, IssueType, IssuePriority, IssueStatus, BugSeverity, GanttTaskStatus

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    user_id: Optional[str] = None

class UserBase(BaseModel):
    name: str
    email: str
    role: UserRole = UserRole.dev
    avatar: Optional[str] = None
    color: str = "bg-blue-500"
    
    @field_validator('email')
    @classmethod
    def validate_email(cls, v):
        # Simple email validation
        if '@' not in v:
            raise ValueError('Invalid email format')
        return v

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: str
    password: str
    
    @field_validator('email')
    @classmethod
    def validate_email(cls, v):
        if '@' not in v:
            raise ValueError('Invalid email format')
        return v

class User(UserBase):
    id: str
    class Config:
        from_attributes = True
        populate_by_name = True

class ProjectBase(BaseModel):
    name: str
    key: str
    description: Optional[str] = None
    leadId: str

class ProjectCreate(ProjectBase):
    pass

class Project(ProjectBase):
    id: str
    class Config:
        from_attributes = True
        populate_by_name = True

class SprintBase(BaseModel):
    name: str
    goal: Optional[str] = None
    startDate: Optional[datetime] = None
    endDate: Optional[datetime] = None
    status: SprintStatus = SprintStatus.not_started
    projectId: str

class SprintCreate(SprintBase):
    pass

class SprintUpdate(BaseModel):
    name: Optional[str] = None
    goal: Optional[str] = None
    startDate: Optional[datetime] = None
    endDate: Optional[datetime] = None
    status: Optional[SprintStatus] = None

class Sprint(SprintBase):
    id: str
    class Config:
        from_attributes = True
        populate_by_name = True

class CommentBase(BaseModel):
    issueId: str
    content: str

class CommentCreate(CommentBase):
    pass

class Comment(CommentBase):
    id: str
    userId: str
    userName: str
    userAvatar: Optional[str] = None
    createdAt: datetime
    class Config:
        from_attributes = True
        populate_by_name = True

class HistoryLogBase(BaseModel):
    issueId: str
    field: str
    from_: str = Field(..., alias="from")
    to: str

class HistoryLogCreate(HistoryLogBase):
    pass

class HistoryLog(HistoryLogBase):
    id: str
    userId: str
    userName: str
    timestamp: datetime
    class Config:
        from_attributes = True
        populate_by_name = True

class IssueBase(BaseModel):
    title: str
    description: Optional[str] = None
    type: IssueType = IssueType.task
    priority: IssuePriority = IssuePriority.medium
    status: IssueStatus = IssueStatus.backlog
    assigneeId: Optional[str] = None
    reporterId: str
    sprintId: Optional[str] = None
    projectId: str
    storyPoints: Optional[int] = None
    startDate: Optional[datetime] = None
    endDate: Optional[datetime] = None
    stepsToReproduce: Optional[str] = None
    environment: Optional[str] = None
    severity: Optional[BugSeverity] = None
    dependsOn: Optional[List[str]] = None

class IssueCreate(IssueBase):
    pass

class IssueUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    type: Optional[IssueType] = None
    priority: Optional[IssuePriority] = None
    status: Optional[IssueStatus] = None
    assigneeId: Optional[str] = None
    sprintId: Optional[str] = None
    storyPoints: Optional[int] = None
    startDate: Optional[datetime] = None
    endDate: Optional[datetime] = None
    stepsToReproduce: Optional[str] = None
    environment: Optional[str] = None
    severity: Optional[BugSeverity] = None
    dependsOn: Optional[List[str]] = None

class Issue(IssueBase):
    id: str
    createdAt: datetime
    updatedAt: datetime
    comments: List[Comment] = []
    history: List[HistoryLog] = []
    class Config:
        from_attributes = True
        populate_by_name = True

class AuditLogBase(BaseModel):
    action: str
    details: str

class AuditLogCreate(AuditLogBase):
    pass

class AuditLog(AuditLogBase):
    id: str
    userId: str
    userName: str
    timestamp: datetime
    class Config:
        from_attributes = True
        populate_by_name = True

class GanttTaskBase(BaseModel):
    name: str
    description: Optional[str] = None
    status: GanttTaskStatus = GanttTaskStatus.not_started
    startDate: datetime
    endDate: datetime
    assignee: Optional[str] = None
    storyPoints: int = 8
    dependsOn: Optional[List[str]] = None
    sprintName: Optional[str] = None
    sprintDescription: Optional[str] = None
    boardId: str

class GanttTaskCreate(GanttTaskBase):
    pass

class GanttTaskUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    status: Optional[GanttTaskStatus] = None
    startDate: Optional[datetime] = None
    endDate: Optional[datetime] = None
    assignee: Optional[str] = None
    storyPoints: Optional[int] = None
    dependsOn: Optional[List[str]] = None
    sprintName: Optional[str] = None
    sprintDescription: Optional[str] = None

class GanttTask(GanttTaskBase):
    id: str
    class Config:
        from_attributes = True
        populate_by_name = True

class GanttBoardBase(BaseModel):
    name: str
    description: Optional[str] = None
    projectId: Optional[str] = None
    startDate: datetime
    endDate: datetime

class GanttBoardCreate(GanttBoardBase):
    sprintCount: int = 4
    sprintDuration: int = 2
    sprintDescriptions: List[str] = []
    participants: List[str] = []

class GanttBoardUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    startDate: Optional[datetime] = None
    endDate: Optional[datetime] = None

class GanttBoard(GanttBoardBase):
    id: str
    createdAt: datetime
    updatedAt: datetime
    tasks: List[GanttTask] = []
    class Config:
        from_attributes = True
        populate_by_name = True
