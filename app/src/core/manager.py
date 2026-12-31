from core.adapters import solar_system, air_conditioning
import asyncio

class Manager:
    def __init__(self):
        self.solar_system_adapter = solar_system.SolarSystemAdapter()
        self.air_conditioning_adapter = air_conditioning.AirConditioningAdapter()

    def low_power_routine(self):
        if self.air_conditioning_adapter.ac_bedrooms_state.info.state == "on":
            self.air_conditioning_adapter.update_ac_state("bedrooms", "off")
        if self.air_conditioning_adapter.ac_living_rooms_state.info.state == "on":
            self.air_conditioning_adapter.update_ac_state("living-rooms", "off")

    async def run_loop(self):
        while True:
            battery_soc = self.solar_system_adapter.solar_system_state.battery_soc
            if battery_soc and battery_soc < 40:
                self.low_power_routine()

            await asyncio.sleep(10)

manager = Manager()
