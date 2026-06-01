#!/usr/bin/env python3
import sys
import os

# Add the project directory to path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from backend.database import SessionLocal, engine, Base
from backend.models import Project, User, Sprint, Issue
from backend.init_db import init_db

def main():
    print("=" * 50)
    print("🚀 CHECKING DATABASE...")
    print("=" * 50)
    
    # Create tables first if needed
    print("\n1. Creating database tables (if missing)...")
    Base.metadata.create_all(bind=engine)
    print("   ✅ Tables checked/created!")
    
    db = SessionLocal()
    
    try:
        # Check users
        users = db.query(User).all()
        print(f"\n2. Found {len(users)} users in DB:")
        for u in users:
            print(f"   • {u.name} ({u.email}) - ID: {u.id}")
            
        # Check projects
        projects = db.query(Project).all()
        print(f"\n3. Found {len(projects)} projects in DB:")
        for p in projects:
            print(f"   • {p.name} ({p.key}) - ID: {p.id}")
            
        if len(projects) == 0:
            print("\n⚠️ NO PROJECTS FOUND! Reinitializing database with sample data...")
            db.close()
            init_db()
            print("\n✅ Database reinitialized!")
            
            # Check again
            db = SessionLocal()
            users = db.query(User).all()
            projects = db.query(Project).all()
            print(f"\n4. After reinitialization:")
            print(f"   • {len(users)} users")
            print(f"   • {len(projects)} projects")
            
        # Check sprints
        sprints = db.query(Sprint).all()
        print(f"\n5. Found {len(sprints)} sprints:")
        for s in sprints:
            print(f"   • {s.name} - Status: {s.status} - ID: {s.id}")
            
        # Check issues
        issues = db.query(Issue).all()
        print(f"\n6. Found {len(issues)} issues:")
        for i in issues[:5]:
            print(f"   • {i.id}: {i.title}")
        if len(issues) > 5:
            print(f"   ... and {len(issues) - 5} more!")
            
        print("\n" + "=" * 50)
        print("🎉 DATABASE IS READY!")
        print("=" * 50)
        print("\nNow log in with:")
        print("  Email: admin@empresa.com")
        print("  Password: admin123")
        
    except Exception as e:
        print(f"\n❌ ERROR: {str(e)}")
        import traceback
        traceback.print_exc()
        
    finally:
        db.close()

if __name__ == "__main__":
    main()
