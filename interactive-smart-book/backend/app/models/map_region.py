from sqlalchemy import Column, Integer, String, JSON
from app.db.base_class import Base

class MapRegion(Base):
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    type = Column(String) # 'district', 'river', 'region'
    svg_path = Column(String)
    tags_json = Column(JSON) # ["agriculture", "cotton", "vidarbha"]
    metadata_json = Column(JSON) # {"population": 12345, "crop": "wheat"}
