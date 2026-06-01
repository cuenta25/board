from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, joinedload
from typing import List
import uuid
from datetime import datetime, timedelta

from ..database import get_db
from ..models import GanttBoard, GanttTask, GanttTaskStatus
from ..schemas import GanttBoard, GanttBoardCreate, GanttBoardUpdate, GanttTask, GanttTaskUpdate, User
from ..security import get_current_active_user

router = APIRouter(prefix="/gantt", tags=["gantt"])


def db_board_to_schema(db_board: GanttBoard) -> GanttBoard:
    """Helper to convert DB model to Pydantic schema"""
    tasks = []
    for task in db_board.tasks:
        dependsOn_list = task.dependsOn.split(",") if task.dependsOn else []
        tasks.append(GanttTask(
            id=task.id,
            name=task.name,
            description=task.description,
            status=task.status,
            startDate=task.startDate,
            endDate=task.endDate,
            assignee=task.assignee,
            storyPoints=task.storyPoints,
            dependsOn=dependsOn_list,
            sprintName=task.sprintName,
            sprintDescription=task.sprintDescription,
            boardId=task.boardId
        ))
    
    return GanttBoard(
        id=db_board.id,
        name=db_board.name,
        description=db_board.description,
        projectId=db_board.projectId,
        startDate=db_board.startDate,
        endDate=db_board.endDate,
        createdAt=db_board.createdAt,
        updatedAt=db_board.updatedAt,
        tasks=tasks
    )


def db_task_to_schema(db_task: GanttTask) -> GanttTask:
    """Helper to convert DB task model to Pydantic"""
    dependsOn_list = db_task.dependsOn.split(",") if db_task.dependsOn else []
    return GanttTask(
        id=db_task.id,
        name=db_task.name,
        description=db_task.description,
        status=db_task.status,
        startDate=db_task.startDate,
        endDate=db_task.endDate,
        assignee=db_task.assignee,
        storyPoints=db_task.storyPoints,
        dependsOn=dependsOn_list,
        sprintName=db_task.sprintName,
        sprintDescription=db_task.sprintDescription,
        boardId=db_task.boardId
    )


@router.get("/boards", response_model=List[GanttBoard])
def get_all_boards(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get all Gantt boards"""
    boards = db.query(GanttBoard).options(joinedload(GanttBoard.tasks)).all()
    return [db_board_to_schema(board) for board in boards]


@router.get("/boards/{board_id}", response_model=GanttBoard)
def get_board(
    board_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get a single Gantt board by ID"""
    board = db.query(GanttBoard).options(joinedload(GanttBoard.tasks)).filter(GanttBoard.id == board_id).first()
    if not board:
        raise HTTPException(status_code=404, detail="Board not found")
    return db_board_to_schema(board)


@router.post("/boards", response_model=GanttBoard)
def create_board(
    board: GanttBoardCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Create a new Gantt board with all tasks"""
    # Check if board name already exists
    existing = db.query(GanttBoard).filter(GanttBoard.name == board.name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Board with this name already exists")
    
    # Create the board
    db_board = GanttBoard(
        id=str(uuid.uuid4()),
        name=board.name,
        description=board.description,
        projectId=board.projectId,
        startDate=board.startDate,
        endDate=board.endDate
    )
    db.add(db_board)
    db.flush()
    
    # Generate sprints and tasks
    sprint_count = board.sprintCount if board.sprintCount > 0 else 4
    sprint_duration = board.sprintDuration if board.sprintDuration > 0 else 2
    participants = board.participants if board.participants else []
    
    current_start = board.startDate
    
    for i in range(sprint_count):
        # Calculate sprint dates
        sprint_end = current_start + timedelta(weeks=sprint_duration)
        if sprint_end > board.endDate:
            sprint_end = board.endDate
        
        # Get sprint name and description
        sprint_name = f"Sprint {i + 1}"
        sprint_desc = board.sprintDescriptions[i] if i < len(board.sprintDescriptions) else f"Sprint {i + 1}"
        
        # Create task for this sprint
        assignee = participants[i % len(participants)] if participants else None
        depends_on = [f"task-{i}"] if i > 0 else []
        
        db_task = GanttTask(
            id=f"task-{i + 1}",
            name=f"{sprint_desc} - Tarea Inicial",
            description=f"Tarea principal para {sprint_desc}. Definir y ejecutar las actividades necesarias para este sprint.",
            status=GanttTaskStatus.not_started,
            startDate=current_start,
            endDate=sprint_end,
            assignee=assignee,
            storyPoints=8,
            dependsOn=",".join(depends_on) if depends_on else None,
            sprintName=sprint_name,
            sprintDescription=sprint_desc,
            boardId=db_board.id
        )
        db.add(db_task)
        
        # Move to next sprint
        current_start = sprint_end
        if current_start > board.endDate:
            break
    
    db.commit()
    
    # Now we need to reload the board with tasks, get the tasks!
    db_board = db.query(GanttBoard).options(joinedload(GanttBoard.tasks)).filter(GanttBoard.id == db_board.id).first()
    
    return db_board_to_schema(db_board)


@router.put("/boards/{board_id}", response_model=GanttBoard)
def update_board(
    board_id: str,
    board: GanttBoardUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Update a Gantt board"""
    db_board = db.query(GanttBoard).filter(GanttBoard.id == board_id).first()
    if not db_board:
        raise HTTPException(status_code=404, detail="Board not found")
    
    update_data = board.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_board, field, value)
    
    db.commit()
    db.refresh(db_board)
    return db_board_to_schema(db_board)


@router.delete("/boards/{board_id}", response_model=dict)
def delete_board(
    board_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Delete a Gantt board"""
    db_board = db.query(GanttBoard).filter(GanttBoard.id == board_id).first()
    if not db_board:
        raise HTTPException(status_code=404, detail="Board not found")
    
    db.delete(db_board)
    db.commit()
    return {"message": "Board deleted successfully"}


@router.get("/boards/{board_id}/tasks", response_model=List[GanttTask])
def get_tasks(
    board_id: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Get all tasks for a board"""
    tasks = db.query(GanttTask).filter(GanttTask.boardId == board_id).all()
    return [db_task_to_schema(task) for task in tasks]


@router.put("/tasks/{task_id}", response_model=GanttTask)
def update_task(
    task_id: str,
    task: GanttTaskUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    """Update a Gantt task"""
    db_task = db.query(GanttTask).filter(GanttTask.id == task_id).first()
    if not db_task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    update_data = task.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        if field == "dependsOn" and isinstance(value, list):
            setattr(db_task, field, ",".join(value) if value else None)
        else:
            setattr(db_task, field, value)
    
    db.commit()
    db.refresh(db_task)
    return db_task_to_schema(db_task)
