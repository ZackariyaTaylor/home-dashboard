import requests
import asyncio
from dataclasses import dataclass
from core.adapters.base_adapter import BaseAdapter, BaseDataclass

SELECT_LIVE_IP = "192.168.1.252"

@dataclass
class SolarSystemStatus(BaseDataclass):
    battery_in_wh_today: float | None = None
    battery_in_wh_total: float | None = None
    battery_out_wh_today: float | None = None
    battery_out_wh_total: float | None = None
    battery_soc: float | None = None
    battery_w: float | None = None
    fault_code: int | None = None
    fault_ts: int | None = None
    gen_status: int | None = None
    grid_in_wh_today: float | None = None
    grid_in_wh_total: float | None = None
    grid_out_wh_today: float | None = None
    grid_out_wh_total: float | None = None
    grid_w: float | None = None
    load_w: float | None = None
    load_wh_today: float | None = None
    load_wh_total: float | None = None
    shunt_w: float | None = None
    solar_wh_today: float | None = None
    solar_wh_total: float | None = None
    solarinverter_w: float | None = None
    timestamp: int | None = None  # Unix time in seconds

# TODO use async requests like httpx
class SolarSystemAdapter(BaseAdapter):
    def __init__(self):
        self.device_id: str | None = None
        self.solar_system_state: SolarSystemStatus = SolarSystemStatus()
        self._task_loop: None | asyncio.Task = None
        self._get_device_id()
        self._set_battery_system_status()
    
    def _get_device_id(self) -> None:
        url = f"http://{SELECT_LIVE_IP}/cgi-bin/solarmonweb/devices/"
        response = requests.get(url).json()[0]
        device_id = response.get("id", None)
        self.device_id = device_id

    def _set_battery_system_status(self) -> None:
        if self.device_id is None:
            return
        url = f"http://{SELECT_LIVE_IP}/cgi-bin/solarmonweb/devices/{self.device_id}/point"
        response = requests.get(url).json()
        self.solar_system_state.update(response.get("items", {}))

    async def _loop(self):
        while True:
            try:
                self._set_battery_system_status()
            except Exception as e:
                print(e)
            await asyncio.sleep(10)
