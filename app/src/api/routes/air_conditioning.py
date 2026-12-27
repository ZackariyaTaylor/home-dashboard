from fastapi import APIRouter, HTTPException
from core.manager import manager

router = APIRouter(prefix="/air-conditioning")


@router.get("/status/{ac}")
def get_bedroom_ac_status(ac: str):
    if ac == "living-rooms":
        return manager.air_conditioning_adapter.ac_living_rooms_state
    elif ac == "bedrooms":
        return manager.air_conditioning_adapter.ac_bedrooms_state

    raise HTTPException(status_code=404, detail="AC not found")

@router.patch("/status/{ac}/{state}")
def update_ac_state(ac: str, state: str):
    if ac not in ["living-rooms", "bedrooms"]:
        raise HTTPException(status_code=404, detail="AC not found")
    if state not in ["on", "off"]:
        raise HTTPException(status_code=400, detail="Invalid state")

    manager.air_conditioning_adapter.update_ac_state(ac, state)