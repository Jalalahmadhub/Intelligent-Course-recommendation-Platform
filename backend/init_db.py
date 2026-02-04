import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from backend.database import engine, Base
from backend.models import sql_models

def init_db():
    print("Initializing Database...")
    Base.metadata.create_all(bind=engine)
    print("Database Initialized!")

if __name__ == "__main__":
    init_db()
