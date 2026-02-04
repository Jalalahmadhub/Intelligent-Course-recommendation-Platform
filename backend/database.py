import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

# Configure engine with connection pooling and pre-ping to handle dropped connections
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,  # Verify connection before usage
    pool_size=10,        # Basic pool size
    max_overflow=20,     # Allow extra connections during load
    pool_recycle=1800    # Recycle connections every 30 mins
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
