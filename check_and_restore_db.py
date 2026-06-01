#!/usr/bin/env python3
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from backend.init_db import init_db
from backend.database import SessionLocal, engine, Base
from backend.models import Project, User

print("🔍 Checking database...")
db = SessionLocal()

try:
    # Check tables
    Base.metadata.create_all(bind=engine)
    print("✅ Tables are present.")
    
    # Check data
    user_count = db.query(User).count()
    project_count = db.query(Project).count()
    print(f"\n📊 Current data:")
    print(f"   - Users: {user_count}")
    print(f"   - Projects: {project_count}")
    
    if user_count == 0 or project_count == 0:
        print("\n⚠️  Data is missing! Reinitializing database...")
        db.close()
        init_db()
        print("\n✅ Database restored successfully!")
    else:
        print("\n✅ Database has all data!")
        
        # Print users
        print("\n👥 Users:")
        users = db.query(User).all()
        for u in users:
            print(f"   - {u.name} ({u.email})")
        
        # Print projects
        print("\n📂 Projects:")
        projects = db.query(Project).all()
        for p in projects:
            print(f"   - {p.name} ({p.key})")
            
finally:
    db.close()
