
from backend.database import SessionLocal, engine, Base
from backend.models import GanttBoard, GanttTask, User
from backend.init_db import init_db

def check_and_fix_db():
    # First, create all tables (in case they weren't there)
    Base.metadata.create_all(bind=engine)
    print("✅ Tables checked/created!")
    
    db = SessionLocal()
    
    try:
        # Check if users are there
        users = db.query(User).all()
        print(f"\n👥 Users found: {len(users)}")
        for u in users:
            print(f"   - {u.name} ({u.email})")
            
        # Check existing boards
        boards = db.query(GanttBoard).all()
        print(f"\n📊 Gantt Boards found: {len(boards)}")
        for b in boards:
            print(f"   - [ID: {b.id}] Name: {b.name}")
            
        tasks = db.query(GanttTask).all()
        print(f"\n📝 Gantt Tasks found: {len(tasks)}")
        
    finally:
        db.close()

if __name__ == "__main__":
    check_and_fix_db()
