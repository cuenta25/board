
import sqlite3
from datetime import datetime, timedelta

db_path = '/home/kasm-user/jira/jira.db'
conn = sqlite3.connect(db_path)
cursor = conn.cursor()

# List all tables
cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = cursor.fetchall()
print("📋 Database Tables:")
for table in tables:
    print(f"  - {table[0]}")

print("\n--- Checking gantt_boards table ---")
try:
    cursor.execute("SELECT COUNT(*) FROM gantt_boards;")
    count = cursor.fetchone()[0]
    print(f"  Number of boards: {count}")
except Exception as e:
    print(f"  ❌ Error checking gantt_boards: {e}")

print("\n--- Checking gantt_tasks table ---")
try:
    cursor.execute("SELECT COUNT(*) FROM gantt_tasks;")
    count = cursor.fetchone()[0]
    print(f"  Number of tasks: {count}")
except Exception as e:
    print(f"  ❌ Error checking gantt_tasks: {e}")

conn.close()
