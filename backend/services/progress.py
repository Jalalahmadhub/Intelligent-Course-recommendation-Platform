from sqlalchemy.orm import Session
from backend.models.sql_models import Course, AssessmentAttempt, Roadmap
from datetime import datetime

class ProgressService:
    def __init__(self, db: Session):
        self.db = db

    def save_roadmap(self, topic: str, roadmap_data: dict, user_id: int):
        # Create Roadmap record
        new_roadmap = Roadmap(
            topic=topic, 
            user_id=user_id,
            target_role=roadmap_data.get('target_role'),
            difficulty=roadmap_data.get('difficulty')
        )
        self.db.add(new_roadmap)
        self.db.flush() # Get the ID

        # Create Course records
        for i, step in enumerate(roadmap_data['steps']):
            # Course 1 is unlocked initially (index 0)
            is_locked = True if i > 0 else False
            new_course = Course(
                roadmap_id=new_roadmap.id,
                title=step['title'],
                description=step['description'],
                youtube_url=step.get('youtube_url'),
                order=i + 1, # Enforce sequential order (1, 2, 3...)
                is_locked=is_locked
            )
            self.db.add(new_course)
        
        self.db.commit()
        self.db.refresh(new_roadmap)
        return new_roadmap

    def submit_assessment(self, course_id: int, score: float):
        passed = score >= 70.0
        
        # Save attempt
        attempt = AssessmentAttempt(
            course_id=course_id,
            score=score,
            passed=passed,
            timestamp=datetime.now().isoformat()
        )
        self.db.add(attempt)

        if passed:
            # Mark current course as completed
            course = self.db.query(Course).filter(Course.id == course_id).first()
            course.is_completed = True
            
            # Unlock next course in sequence
            next_course = self.db.query(Course).filter(
                Course.roadmap_id == course.roadmap_id,
                Course.order == course.order + 1
            ).first()
            
            if next_course:
                next_course.is_locked = False
        
        self.db.commit()
        return attempt
