import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.database import engine
from sqlalchemy import text

def add_youtube_url_column():
    print("Adding youtube_url column to courses table...")
    try:
        with engine.connect() as conn:
            conn.execute(text("ALTER TABLE courses ADD COLUMN youtube_url VARCHAR"))
            conn.commit()
        print("✅ Column added successfully!")
    except Exception as e:
        if "already exists" in str(e).lower() or "duplicate column" in str(e).lower():
            print("✅ Column already exists!")
        else:
            print(f"Error: {e}")
            raise

if __name__ == "__main__":
    add_youtube_url_column()
