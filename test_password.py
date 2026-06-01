#!/usr/bin/env python3
from backend.security import get_password_hash, verify_password

print("=== Probando hashing de password ===")
test_password = "admin123"
print(f"Password: {test_password}")

# Hash the password
hashed = get_password_hash(test_password)
print(f"Hashed: {hashed}")

# Verify it
verified = verify_password(test_password, hashed)
print(f"Verificado: {verified}")

if verified:
    print("✅ El hashing y verificación funcionan correctamente!")
else:
    print("❌ Error en la verificación de password!")
