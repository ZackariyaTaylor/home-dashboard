from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from core.manager import manager
from api.routes.solar_system import router as ss_router
from api.routes.air_conditioning import router as ac_router
import asyncio

@asynccontextmanager
async def lifespan(app: FastAPI):
    manager.solar_system_adapter.start_loop()
    manager.air_conditioning_adapter.start_loop()
    yield
    await manager.solar_system_adapter.stop_loop()
    await manager.air_conditioning_adapter.stop_loop()

app = FastAPI(lifespan=lifespan)
app.include_router(ss_router)
app.include_router(ac_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_methods=["*"],
    allow_headers=["*"],
)