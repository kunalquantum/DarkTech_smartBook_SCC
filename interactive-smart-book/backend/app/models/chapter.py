from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.orm import relationship
from app.db.base_class import Base

class Chapter(Base):
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(Text, nullable=True)
    order = Column(Integer, default=0)
    content_url = Column(String, nullable=True)
    
    # Relationships
    simulations = relationship("Simulation", back_populates="chapter")
    questions = relationship("Question", back_populates="chapter")
    performance_stats = relationship("UserPerformance", back_populates="chapter")
