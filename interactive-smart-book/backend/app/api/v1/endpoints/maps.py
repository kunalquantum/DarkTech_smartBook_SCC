from typing import Any, List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.db.session import get_db
from app.models.map_region import MapRegion
from app.schemas.all import MapRegionDTO

router = APIRouter()

@router.get("/", response_model=List[MapRegionDTO])
async def read_map_regions(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
) -> Any:
    result = await db.execute(select(MapRegion).offset(skip).limit(limit))
    return result.scalars().all()
