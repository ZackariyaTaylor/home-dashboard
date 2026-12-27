from fastapi import APIRouter
from core.manager import manager

router = APIRouter(prefix="/solar-system")

@router.get("/status")
def solar_system_status():
    return manager.solar_system_adapter.solar_system_state
