from pydantic import BaseModel, Field
from typing import List, Optional

class CourseStep(BaseModel):
    title: str = Field(..., description="The title of the course or learning module")
    description: str = Field(..., description="Brief description of what will be learned")
    youtube_url: Optional[str] = Field(None, description="Recommended YouTube course/playlist URL")
    order: int = Field(..., description="The sequence order of this course in the roadmap")
    is_locked: bool = True

class Roadmap(BaseModel):
    topic: str
    target_role: str
    difficulty: str
    steps: List[CourseStep]
