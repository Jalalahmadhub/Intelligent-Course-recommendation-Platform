from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Float, JSON
from sqlalchemy.orm import relationship
from backend.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    created_at = Column(String)

    roadmaps = relationship("Roadmap", back_populates="user")

class Roadmap(Base):
    __tablename__ = "roadmaps"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    topic = Column(String)
    target_role = Column(String, nullable=True)
    difficulty = Column(String, nullable=True)
    
    user = relationship("User", back_populates="roadmaps")
    courses = relationship("Course", back_populates="roadmap", cascade="all, delete-orphan")

class Course(Base):
    __tablename__ = "courses"

    id = Column(Integer, primary_key=True, index=True)
    roadmap_id = Column(Integer, ForeignKey("roadmaps.id"))
    title = Column(String)
    description = Column(String)
    youtube_url = Column(String, nullable=True)
    order = Column(Integer)
    is_locked = Column(Boolean, default=True)
    is_completed = Column(Boolean, default=False)

    roadmap = relationship("Roadmap", back_populates="courses")
    assessments = relationship("AssessmentAttempt", back_populates="course")

class AssessmentAttempt(Base):
    __tablename__ = "assessment_attempts"

    id = Column(Integer, primary_key=True, index=True)
    course_id = Column(Integer, ForeignKey("courses.id"))
    score = Column(Float)
    passed = Column(Boolean)
    timestamp = Column(String) # For simplicity, can be DateTime later

    course = relationship("Course", back_populates="assessments")
