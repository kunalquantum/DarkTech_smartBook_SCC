from sqlalchemy import Column, Integer, String, ForeignKey, JSON, DateTime
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.base_class import Base

class Simulation(Base):
    id = Column(Integer, primary_key=True, index=True)
    chapter_id = Column(Integer, ForeignKey("chapter.id"))
    title = Column(String)
    type = Column(String)  # 'ap', 'electricity', 'map_quiz'
    config_json = Column(JSON, nullable=True)
    
    # Relationships
    chapter = relationship("Chapter", back_populates="simulations")
    attempts = relationship("SimulationAttempt", back_populates="simulation")

class SimulationAttempt(Base):
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, index=True)  # In real app, ForeignKey to User
    simulation_id = Column(Integer, ForeignKey("simulation.id"))
    inputs_json = Column(JSON)
    result_json = Column(JSON)
    is_correct = Column(Integer, default=0) # 0 or 1, or boolean
    timestamp = Column(DateTime(timezone=True), server_default=func.now())
    
    simulation = relationship("Simulation", back_populates="attempts")
