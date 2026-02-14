from sqlalchemy import Column, Integer, String, JSON, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from app.db.base_class import Base

class Question(Base):
    id = Column(Integer, primary_key=True, index=True)
    chapter_id = Column(Integer, ForeignKey("chapter.id"))
    text = Column(String)
    options_json = Column(JSON)  # List of options
    correct_answer = Column(String)
    difficulty = Column(String) # 'easy', 'medium', 'hard'
    tags_json = Column(JSON)    # ["ap", "formula", "2023"]
    pyq_info_json = Column(JSON, nullable=True) # {"year": 2022, "exam": "SSC"}
    marks = Column(Integer, default=1)
    
    chapter = relationship("Chapter", back_populates="questions")
