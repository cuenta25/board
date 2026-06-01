#!/usr/bin/env python3
from backend.database import SessionLocal
from backend.models import User

db = SessionLocal()
print("=== Usuarios en la base de datos ===")
users = db.query(User).all()
for user in users:
    print(f"ID: {user.id}")
    print(f"Nombre: {user.name}")
    print(f"Email: {user.email}")
    print(f"Rol: {user.role}")
    print(f"Hashed Password: {user.hashed_password[:20]}...")
    print("-" * 40)
db.close()
