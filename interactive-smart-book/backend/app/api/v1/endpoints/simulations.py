from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.db.session import get_db
from app.models.simulation import Simulation, SimulationAttempt
from app.schemas.all import Simulation as SimulationSchema

router = APIRouter()

@router.get("/", response_model=List[SimulationSchema])
async def read_simulations(
    skip: int = 0,
    limit: int = 100,
    db: AsyncSession = Depends(get_db),
) -> Any:
    result = await db.execute(select(Simulation).offset(skip).limit(limit))
    return result.scalars().all()

@router.post("/attempt")
async def create_simulation_attempt(
    simulation_id: int,
    inputs: dict,
    result: dict,
    db: AsyncSession = Depends(get_db),
):
    attempt = SimulationAttempt(
        simulation_id=simulation_id,
        inputs_json=inputs,
        result_json=result,
        user_id=1 # Placeholder for auth user
    )
    db.add(attempt)
    await db.commit()
    await db.refresh(attempt)
    return {"status": "success", "attempt_id": attempt.id}
