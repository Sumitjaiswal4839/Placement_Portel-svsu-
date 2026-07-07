from pydantic import BaseModel, Field, ValidationError, validator
from typing import List, Optional

class UpdateProfileModel(BaseModel):
    uid: str
    name: Optional[str]
    cgpa: Optional[float]
    branch: Optional[str]
    skills: Optional[List[str]]

    @validator('cgpa')
    def cgpa_range(cls, v):
        if v is None:
            return v
        if v < 0 or v > 10:
            raise ValueError('cgpa must be between 0 and 10')
        return v

class CreateDriveModel(BaseModel):
    companyName: str = Field(..., min_length=1)
    jobRole: str = Field(..., min_length=1)
    ctc: Optional[str]
    minCGPA: Optional[float] = 0.0

    @validator('minCGPA')
    def min_cgpa_range(cls, v):
        if v is None:
            return 0.0
        if v < 0 or v > 10:
            raise ValueError('minCGPA must be between 0 and 10')
        return v

class SaveAiScoreModel(BaseModel):
    uid: str
    score: Optional[float]
    feedback: Optional[str]
    weak_areas: Optional[List[str]]


def validate_model(model_class, payload):
    try:
        model_class(**payload)
        return None
    except ValidationError as e:
        return e.json()

*** End Patch