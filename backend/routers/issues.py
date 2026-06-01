from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import Issue as DBIssue, User as DBUser
from ..schemas import Issue, IssueCreate, IssueUpdate, User
from ..security import get_current_active_user

router = APIRouter()

def db_issue_to_schema(issue: DBIssue) -> Issue:
    """Convert DB issue to schema, handling dependsOn conversion"""
    issue_dict = {
        "id": issue.id,
        "title": issue.title,
        "description": issue.description,
        "type": issue.type,
        "priority": issue.priority,
        "status": issue.status,
        "assigneeId": issue.assigneeId,
        "reporterId": issue.reporterId,
        "sprintId": issue.sprintId,
        "projectId": issue.projectId,
        "storyPoints": issue.storyPoints,
        "startDate": issue.startDate,
        "endDate": issue.endDate,
        "createdAt": issue.createdAt,
        "updatedAt": issue.updatedAt,
        "stepsToReproduce": issue.stepsToReproduce,
        "environment": issue.environment,
        "severity": issue.severity,
        "dependsOn": issue.dependsOn.split(",") if issue.dependsOn else None,
        "comments": issue.comments,
        "history": issue.history
    }
    return Issue(**issue_dict)

@router.get("/", response_model=List[Issue])
def get_issues(
    project_id: str = None,
    sprint_id: str = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    query = db.query(DBIssue)
    if project_id:
        query = query.filter(DBIssue.projectId == project_id)
    if sprint_id:
        query = query.filter(DBIssue.sprintId == sprint_id)
    issues = query.all()
    return [db_issue_to_schema(issue) for issue in issues]

@router.get("/{issue_id}", response_model=Issue)
def get_issue(
    issue_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    issue = db.query(DBIssue).filter(DBIssue.id == issue_id).first()
    if issue is None:
        raise HTTPException(status_code=404, detail="Issue not found")
    return db_issue_to_schema(issue)

@router.post("/", response_model=Issue)
def create_issue(
    issue: IssueCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    db_issue = DBIssue(
        id=issue.id,
        title=issue.title,
        description=issue.description,
        type=issue.type,
        priority=issue.priority,
        status=issue.status,
        assigneeId=issue.assigneeId,
        reporterId=issue.reporterId,
        sprintId=issue.sprintId,
        projectId=issue.projectId,
        storyPoints=issue.storyPoints,
        startDate=issue.startDate,
        endDate=issue.endDate,
        stepsToReproduce=issue.stepsToReproduce,
        environment=issue.environment,
        severity=issue.severity,
        dependsOn=",".join(issue.dependsOn) if issue.dependsOn else None
    )
    db.add(db_issue)
    db.commit()
    db.refresh(db_issue)
    return db_issue_to_schema(db_issue)

@router.put("/{issue_id}", response_model=Issue)
def update_issue(
    issue_id: str,
    issue_update: IssueUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    db_issue = db.query(DBIssue).filter(DBIssue.id == issue_id).first()
    if db_issue is None:
        raise HTTPException(status_code=404, detail="Issue not found")
    
    update_data = issue_update.model_dump(exclude_unset=True)
    
    # Handle dependsOn specially
    if "dependsOn" in update_data:
        depends_on = update_data.pop("dependsOn")
        db_issue.dependsOn = ",".join(depends_on) if depends_on else None
    
    # Update other fields
    for key, value in update_data.items():
        setattr(db_issue, key, value)
    
    db.commit()
    db.refresh(db_issue)
    return db_issue_to_schema(db_issue)

@router.delete("/{issue_id}")
def delete_issue(
    issue_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    issue = db.query(DBIssue).filter(DBIssue.id == issue_id).first()
    if issue is None:
        raise HTTPException(status_code=404, detail="Issue not found")
    db.delete(issue)
    db.commit()
    return {"message": "Issue deleted successfully"}
