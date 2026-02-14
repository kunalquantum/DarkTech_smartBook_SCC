from fastapi import APIRouter
from app.api.v1.endpoints import chapters, simulations, questions, maps

api_router = APIRouter()
api_router.include_router(chapters.router, prefix="/chapters", tags=["chapters"])
api_router.include_router(simulations.router, prefix="/simulations", tags=["simulations"])
api_router.include_router(questions.router, prefix="/questions", tags=["questions"])
api_router.include_router(maps.router, prefix="/map", tags=["map"])
