from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.db.session import get_db
from app.models.chapter import Chapter
from app.schemas.all import ChapterDTO

router = APIRouter()

@router.get("/", response_model=List[ChapterDTO])
async def read_chapters(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Retrieve chapters.
    """
    result = await db.execute(select(Chapter).offset(skip).limit(limit))
    chapters = result.scalars().all()
    return chapters

@router.get("/{id}", response_model=ChapterDTO)
async def read_chapter(
    id: int,
    db: AsyncSession = Depends(get_db),
) -> Any:
    """
    Get chapter by ID.
    """
    result = await db.execute(select(Chapter).where(Chapter.id == id))
    chapter = result.scalars().first()
    if not chapter:
        raise HTTPException(status_code=404, detail="Chapter not found")
    return chapter
