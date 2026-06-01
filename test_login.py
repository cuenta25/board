#!/usr/bin/env python3
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

print("=== Test 1: Root endpoint ===")
response = client.get("/")
print(f"Status: {response.status_code}")
print(f"Response: {response.json()}")

print("\n=== Test 2: Login with admin credentials ===")
login_data = {
    "email": "admin@empresa.com",
    "password": "admin123"
}
response = client.post("/api/auth/login", json=login_data)
print(f"Status: {response.status_code}")
print(f"Response: {response.json()}")
if response.status_code == 200:
    print("✅ Login exitoso!")
    token = response.json()["access_token"]
    
    print("\n=== Test 3: Get current user ===")
    response = client.get(
        "/api/auth/me",
        headers={"Authorization": f"Bearer {token}"}
    )
    print(f"Status: {response.status_code}")
    print(f"Response: {response.json()}")
else:
    print("❌ Login fallido!")
