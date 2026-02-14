from sqlalchemy import Column, Integer, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.db.base_class import Base

class UserPerformance(Base):
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)
    chapter_id = Column(Integer, ForeignKey("chapter.id"))
    
    total_score = Column(Float, default=0.0)
    questions_attempted = Column(Integer, default=0)
    correct_answers = Column(Integer, default=0)
    average_speed_seconds = Column(Float, default=0.0)
    
    probability_score = Column(Float, default=0.0) # Calculated by ML logic
    predicted_marks = Column(Float, default=0.0)
    
    chapter = relationship("Chapter", back_populates="performance_stats")
