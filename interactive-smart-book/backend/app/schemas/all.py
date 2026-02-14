from pydantic import BaseModel
from typing import List, Optional, Any

# --- Shared Schemas ---
class SimulationBase(BaseModel):
    title: str
    type: str # 'ap', 'electricity', 'map_quiz'
    config_json: Optional[Any] = None

class Simulation(SimulationBase):
    id: int
    chapter_id: int
    class Config:
        from_attributes = True

class QuestionBase(BaseModel):
    text: str
    options_json: Any
    difficulty: str
    tags_json: Any
    marks: int

class Question(QuestionBase):
    id: int
    chapter_id: int
    class Config:
        from_attributes = True

class ChapterBase(BaseModel):
    title: str
    description: Optional[str] = None
    order: int
    content_url: Optional[str] = None

class ChapterDTO(ChapterBase):
    id: int
    simulations: List[Simulation] = []
    questions: List[Question] = []
    class Config:
        from_attributes = True

class MapRegionDTO(BaseModel):
    id: int
    name: str
    type: str
    svg_path: str
    tags_json: Any
    metadata_json: Any
    class Config:
        from_attributes = True
