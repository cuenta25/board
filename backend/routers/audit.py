from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import AuditLog as DBAuditLog, User as DBUser
from ..schemas import AuditLog, AuditLogCreate, User
from ..security import get_current_active_user

router = APIRouter()

@router.get("/", response_model=List[AuditLog])
def get_audit_logs(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    logs = db.query(DBAuditLog).order_by(DBAuditLog.timestamp.desc()).all()
    return logs

@router.post("/", response_model=AuditLog)
def create_audit_log(
    log: AuditLogCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    log_id = f"log-{db.query(DBAuditLog).count() + 1}"
    db_log = DBAuditLog(
        id=log_id,
        userId=current_user.id,
        userName=current_user.name,
        action=log.action,
        details=log.details
    )
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return db_log
