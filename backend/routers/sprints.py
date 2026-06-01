from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import Sprint as DBSprint, User as DBUser
from ..schemas import Sprint, SprintCreate, SprintUpdate, User
from ..security import get_current_active_user

router = APIRouter()

@router.get("/", response_model=List[Sprint])
def get_sprints(
    project_id: str = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    query = db.query(DBSprint)
    if project_id:
        query = query.filter(DBSprint.projectId == project_id)
    sprints = query.all()
    return sprints

@router.get("/{sprint_id}", response_model=Sprint)
def get_sprint(
    sprint_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    sprint = db.query(DBSprint).filter(DBSprint.id == sprint_id).first()
    if sprint is None:
        raise HTTPException(status_code=404, detail="Sprint not found")
    return sprint

@router.post("/", response_model=Sprint)
def create_sprint(
    sprint: SprintCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    sprint_id = f"sprint-{db.query(DBSprint).count() + 1}"
    db_sprint = DBSprint(
        id=sprint_id,
        name=sprint.name,
        goal=sprint.goal,
        startDate=sprint.startDate,
        endDate=sprint.endDate,
        status=sprint.status,
        projectId=sprint.projectId
    )
    db.add(db_sprint)
    db.commit()
    db.refresh(db_sprint)
    return db_sprint

@router.put("/{sprint_id}", response_model=Sprint)
def update_sprint(
    sprint_id: str,
    sprint_update: SprintUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    db_sprint = db.query(DBSprint).filter(DBSprint.id == sprint_id).first()
    if db_sprint is None:
        raise HTTPException(status_code=404, detail="Sprint not found")
    
    for key, value in sprint_update.model_dump(exclude_unset=True).items():
        setattr(db_sprint, key, value)
    
    db.commit()
    db.refresh(db_sprint)
    return db_sprint

@router.delete("/{sprint_id}")
def delete_sprint(
    sprint_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    sprint = db.query(DBSprint).filter(DBSprint.id == sprint_id).first()
    if sprint is None:
        raise HTTPException(status_code=404, detail="Sprint not found")
    db.delete(sprint)
    db.commit()
    return {"message": "Sprint deleted successfully"}
