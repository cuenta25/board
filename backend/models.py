from sqlalchemy import Column, String, Integer, ForeignKey, DateTime, Text, Enum as SQLEnum
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from .database import Base
import enum

class UserRole(str, enum.Enum):
    admin = "admin"
    po = "po"
    dev = "dev"
    qa = "qa"

class SprintStatus(str, enum.Enum):
    not_started = "not_started"
    active = "active"
    completed = "completed"

class IssueType(str, enum.Enum):
    story = "story"
    task = "task"
    bug = "bug"

class IssuePriority(str, enum.Enum):
    highest = "highest"
    high = "high"
    medium = "medium"
    low = "low"
    lowest = "lowest"

class IssueStatus(str, enum.Enum):
    backlog = "backlog"
    todo = "todo"
    in_progress = "in_progress"
    in_review = "in_review"
    done = "done"

class BugSeverity(str, enum.Enum):
    critical = "critical"
    major = "major"
    minor = "minor"
    trivial = "trivial"

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(SQLEnum(UserRole), default=UserRole.dev, nullable=False)
    avatar = Column(String, nullable=True)
    color = Column(String, default="bg-blue-500", nullable=False)

    reported_issues = relationship("Issue", foreign_keys="Issue.reporterId", back_populates="reporter")
    assigned_issues = relationship("Issue", foreign_keys="Issue.assigneeId", back_populates="assignee")
    comments = relationship("Comment", back_populates="user")
    history_logs = relationship("HistoryLog", back_populates="user")
    audit_logs = relationship("AuditLog", back_populates="user")
    projects_led = relationship("Project", foreign_keys="Project.leadId", back_populates="lead")

class Project(Base):
    __tablename__ = "projects"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False)
    key = Column(String, unique=True, index=True, nullable=False)
    description = Column(Text, nullable=True)
    leadId = Column(String, ForeignKey("users.id"), nullable=False)

    lead = relationship("User", foreign_keys=[leadId], back_populates="projects_led")
    sprints = relationship("Sprint", back_populates="project", cascade="all, delete-orphan")
    issues = relationship("Issue", back_populates="project", cascade="all, delete-orphan")
    gantt_boards = relationship("GanttBoard", back_populates="project", cascade="all, delete-orphan")

class Sprint(Base):
    __tablename__ = "sprints"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    goal = Column(Text, nullable=True)
    startDate = Column(DateTime, nullable=True)
    endDate = Column(DateTime, nullable=True)
    status = Column(SQLEnum(SprintStatus), default=SprintStatus.not_started, nullable=False)
    projectId = Column(String, ForeignKey("projects.id"), nullable=False)

    project = relationship("Project", back_populates="sprints")
    issues = relationship("Issue", back_populates="sprint")

class Issue(Base):
    __tablename__ = "issues"

    id = Column(String, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    type = Column(SQLEnum(IssueType), default=IssueType.task, nullable=False)
    priority = Column(SQLEnum(IssuePriority), default=IssuePriority.medium, nullable=False)
    status = Column(SQLEnum(IssueStatus), default=IssueStatus.backlog, nullable=False)
    assigneeId = Column(String, ForeignKey("users.id"), nullable=True)
    reporterId = Column(String, ForeignKey("users.id"), nullable=False)
    sprintId = Column(String, ForeignKey("sprints.id"), nullable=True)
    projectId = Column(String, ForeignKey("projects.id"), nullable=False)
    storyPoints = Column(Integer, nullable=True)
    startDate = Column(DateTime, nullable=True)
    endDate = Column(DateTime, nullable=True)
    createdAt = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updatedAt = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    stepsToReproduce = Column(Text, nullable=True)
    environment = Column(String, nullable=True)
    severity = Column(SQLEnum(BugSeverity), nullable=True)
    dependsOn = Column(Text, nullable=True)  # Comma-separated issue IDs

    reporter = relationship("User", foreign_keys=[reporterId], back_populates="reported_issues")
    assignee = relationship("User", foreign_keys=[assigneeId], back_populates="assigned_issues")
    sprint = relationship("Sprint", back_populates="issues")
    project = relationship("Project", back_populates="issues")
    comments = relationship("Comment", back_populates="issue", cascade="all, delete-orphan")
    history = relationship("HistoryLog", back_populates="issue", cascade="all, delete-orphan")

class Comment(Base):
    __tablename__ = "comments"

    id = Column(String, primary_key=True, index=True)
    issueId = Column(String, ForeignKey("issues.id"), nullable=False)
    userId = Column(String, ForeignKey("users.id"), nullable=False)
    userName = Column(String, nullable=False)
    userAvatar = Column(String, nullable=True)
    content = Column(Text, nullable=False)
    createdAt = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    issue = relationship("Issue", back_populates="comments")
    user = relationship("User", back_populates="comments")

class HistoryLog(Base):
    __tablename__ = "history_logs"

    id = Column(String, primary_key=True, index=True)
    issueId = Column(String, ForeignKey("issues.id"), nullable=False)
    userId = Column(String, ForeignKey("users.id"), nullable=False)
    userName = Column(String, nullable=False)
    field = Column(String, nullable=False)
    from_ = Column("from", String, nullable=False)
    to = Column(String, nullable=False)
    timestamp = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    issue = relationship("Issue", back_populates="history")
    user = relationship("User", back_populates="history_logs")

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(String, primary_key=True, index=True)
    userId = Column(String, ForeignKey("users.id"), nullable=False)
    userName = Column(String, nullable=False)
    action = Column(String, nullable=False)
    details = Column(Text, nullable=False)
    timestamp = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    user = relationship("User", back_populates="audit_logs")

class GanttBoard(Base):
    __tablename__ = "gantt_boards"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, index=True, nullable=False, unique=True)
    description = Column(Text, nullable=True)
    projectId = Column(String, ForeignKey("projects.id"), nullable=True)
    startDate = Column(DateTime, nullable=False)
    endDate = Column(DateTime, nullable=False)
    createdAt = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updatedAt = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
    
    tasks = relationship("GanttTask", back_populates="board", cascade="all, delete-orphan")
    project = relationship("Project", back_populates="gantt_boards")

class GanttTaskStatus(str, enum.Enum):
    not_started = "not_started"
    in_progress = "in_progress"
    completed = "completed"

class GanttTask(Base):
    __tablename__ = "gantt_tasks"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    status = Column(SQLEnum(GanttTaskStatus), default=GanttTaskStatus.not_started, nullable=False)
    startDate = Column(DateTime, nullable=False)
    endDate = Column(DateTime, nullable=False)
    assignee = Column(String, nullable=True)
    storyPoints = Column(Integer, default=8)
    dependsOn = Column(Text, nullable=True)  # Comma-separated task IDs
    sprintName = Column(String, nullable=True)
    sprintDescription = Column(String, nullable=True)
    boardId = Column(String, ForeignKey("gantt_boards.id"), nullable=False)
    
    board = relationship("GanttBoard", back_populates="tasks")
