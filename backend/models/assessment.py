from pydantic import BaseModel, Field
from typing import List

class Question(BaseModel):
    id: int
    text: str = Field(..., description="The question text")
    options: List[str] = Field(..., description="Exactly 4 multiple choice options", min_items=4, max_items=4)
    correct_answer: str = Field(..., description="The correct option string")
    explanation: str = Field(..., description="Brief explanation of why the answer is correct")

class Assessment(BaseModel):
    course_title: str
    questions: List[Question] = Field(..., min_items=5, max_items=5)
