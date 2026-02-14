from typing import Any, List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.db.session import get_db
from app.models.question import Question
from app.schemas.all import Question as QuestionSchema

router = APIRouter()

@router.get("/", response_model=List[QuestionSchema])
async def read_questions(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
) -> Any:
    result = await db.execute(select(Question).offset(skip).limit(limit))
    return result.scalars().all()
