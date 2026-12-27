from core.adapters import solar_system, air_conditioning
import asyncio

class Manager:
    def __init__(self):
        self.solar_system_adapter = solar_system.SolarSystemAdapter()
        self.air_conditioning_adapter = air_conditioning.AirConditioningAdapter()

    async def run_loop(self):
        while True:
            await asyncio.sleep(10)

manager = Manager()
