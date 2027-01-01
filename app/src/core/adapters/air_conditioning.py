from core.adapters.base_adapter import BaseAdapter, BaseDataclass
import asyncio
from pymyair.pymyair import MyAir
from dataclasses import dataclass, field

TABLET_IP = "192.168.1.111"

@dataclass
class AirConditionerInfo(BaseDataclass):
    countDownToOff: int | None = None
    countDownToOn: int | None = None
    fan: str | None = None
    mode: str | None = None
    name: str | None = None
    state: str | None = None

@dataclass
class AirConditionerZone(BaseDataclass):
    name: str | None = None
    error: int | None = None
    measuredTemp: float | None = None
    setTemp: float | None = None
    state: str | None = None

@dataclass
class AirConditionerStatus(BaseDataclass):
    info: AirConditionerInfo = field(default_factory=AirConditionerInfo)
    zones: dict[str, AirConditionerZone] = field(default_factory=dict)

class AirConditioningAdapter(BaseAdapter):
    def __init__(self):
        self._task_loop: None | asyncio.Task = None
        self._ma_bedrooms = MyAir(host=TABLET_IP, aircon="ac1")
        self._ma_living = MyAir(host=TABLET_IP, aircon="ac2")
        self.ac_bedrooms_state = AirConditionerStatus()
        self.ac_living_rooms_state = AirConditionerStatus()

    def update_ac_state(self, ac: str, state: str):
        if ac == "living-rooms":
            self._ma_living.mode = state
        elif ac == "bedrooms":
            self._ma_bedrooms.mode = state

    async def _loop(self):
        while True:
            try:
                ac1_status = self._ma_bedrooms.update().get("aircons", {}).get("ac1", {})
                ac2_status = self._ma_living.update().get("aircons", {}).get("ac2", {})

                self.ac_bedrooms_state.update(ac1_status)
                self.ac_living_rooms_state.update(ac2_status)
            except Exception as e:
                print(e)
            await asyncio.sleep(5)
