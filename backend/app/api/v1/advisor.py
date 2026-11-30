from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.services.advisor import generate_site_advice

router = APIRouter(tags=["Advisor"])


class AdvisorRequestIn(BaseModel):
    mineral: str = ""
    location: str = ""
    stage: str = ""
    challenges: list[str] = Field(default_factory=list)
    description: str = Field(..., min_length=30, max_length=3000)
    goals: str = ""


@router.post("/advisor")
async def post_site_advice(payload: AdvisorRequestIn):
    """Return structured TechMining service recommendations for a site."""
    advice = await generate_site_advice(payload.model_dump())
    return {"ok": True, "advice": advice}
