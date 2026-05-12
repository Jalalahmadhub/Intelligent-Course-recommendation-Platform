import time
from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.services.progress import ProgressService
from backend.ai.agent import RoadmapAgent, DatasetNoMatchError
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware
from backend.routers import auth
from backend.routers.auth import get_current_user
from backend.models.sql_models import User, Roadmap

app = FastAPI(title="Intelligent Course Recommendation Platform API")

# CRITICAL: Add CORS middleware BEFORE routers
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Add routers AFTER CORS middleware
app.include_router(auth.router)
print("DEBUG: Loading Backend Version 2.0 (With Manual Serialization)")

@app.on_event("startup")
async def startup_event():
    print("=" * 60)
    print("🚀 Backend Server Starting...")
    print(f"📍 API URL: http://localhost:8000")
    print(f"📚 API Docs: http://localhost:8000/docs")
    print(f"✅ CORS enabled for: http://localhost:3000")
    print("=" * 60)

agent = RoadmapAgent()

class GoalRequest(BaseModel):
    goal: str
    source: str = "youtube"  # Options: youtube, udemy, coursera, edx, freecodecamp, dataset

class AssessmentSubmit(BaseModel):
    score: float

@app.get("/")
def read_root():
    return {"message": "Welcome to the Intelligent Course Recommendation Platform API"}

def serialize_roadmap(db_roadmap):
    return {
        "id": db_roadmap.id,
        "topic": db_roadmap.topic,
        "target_role": db_roadmap.target_role,
        "difficulty": db_roadmap.difficulty,
        "courses": [
            {
                "id": c.id,
                "title": c.title,
                "description": c.description,
                "youtube_url": c.youtube_url,
                "order": c.order,
                "is_locked": c.is_locked,
                "is_completed": c.is_completed
            } for c in sorted(db_roadmap.courses, key=lambda x: x.order)
        ]
    }

@app.post("/roadmap")
def create_roadmap(request: GoalRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    start_time = time.time()
    try:
        print(f"DEBUG: Starting roadmap generation for goal: {request.goal}, Source: {request.source}, User: {current_user.email}")
        
        # Validate if the query is course-related
        validation = agent.validate_query(request.goal)
        if not validation["is_valid"]:
            print(f"DEBUG: Query rejected as non-educational: {request.goal}")
            raise HTTPException(status_code=400, detail=validation["message"])
        
        roadmap_data = agent.generate_roadmap(request.goal, source=request.source)
        print(f"DEBUG: Agent finished in {time.time() - start_time:.2f}s")
        
        progress_service = ProgressService(db)
        db_roadmap = progress_service.save_roadmap(request.goal, roadmap_data, current_user.id)
        print(f"DEBUG: Saved to DB in {time.time() - start_time:.2f}s total")
        
        response_data = serialize_roadmap(db_roadmap)
        
        print(f"DEBUG: Returning response in {time.time() - start_time:.2f}s total")
        return response_data
    except DatasetNoMatchError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except HTTPException:
        raise
    except Exception as e:
        print(f"ERROR: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/roadmap/{roadmap_id}")
def get_roadmap(roadmap_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    roadmap = db.query(Roadmap).filter(Roadmap.id == roadmap_id).first()
    if not roadmap:
        raise HTTPException(status_code=404, detail="Roadmap not found")
    
    # Ensure user owns this roadmap
    if roadmap.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to view this roadmap")
    
    return serialize_roadmap(roadmap)

@app.get("/api/user/progress")
def get_user_progress(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    roadmap = db.query(Roadmap).filter(Roadmap.user_id == current_user.id).order_by(Roadmap.id.desc()).first()
    if not roadmap:
        return {"roadmap": None}
    
    return {"roadmap": serialize_roadmap(roadmap)}

@app.get("/course/{course_id}/assessment")
def get_assessment(course_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    from backend.models.sql_models import Course
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Verify ownership
    if course.roadmap.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to access this course")
    
    if course.is_locked:
        raise HTTPException(status_code=403, detail="Course is locked")
    
    assessment = agent.generate_assessment(course.title, course.description)
    return assessment

@app.post("/course/{course_id}/submit")
def submit_test(course_id: int, request: AssessmentSubmit, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    from backend.models.sql_models import Course
    course = db.query(Course).filter(Course.id == course_id).first()
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Verify ownership
    if course.roadmap.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized to submit for this course")

    progress_service = ProgressService(db)
    attempt = progress_service.submit_assessment(course_id, request.score)
    # Manually serialize attempt
    return {
        "id": attempt.id,
        "course_id": attempt.course_id,
        "score": attempt.score,
        "passed": attempt.passed,
        "timestamp": attempt.timestamp
    }
