from abc import ABC, abstractmethod
from dataclasses import dataclass, fields
import asyncio
from dataclasses import dataclass, fields
from typing import get_args, get_origin, get_type_hints

class BaseAdapter(ABC):
    @abstractmethod
    async def _loop(self):
        pass

    def start_loop(self):
        self._task_loop = asyncio.create_task(self._loop())

    async def stop_loop(self) -> None:
        if self._task_loop:
            self._task_loop.cancel()
            try:
                await self._task_loop
            except asyncio.CancelledError:
                pass

@dataclass
class BaseDataclass:
    def update(self, data: dict) -> None:
        hints = get_type_hints(type(self))
        for f in fields(self):
            if f.name not in data:
                continue
            value = data[f.name]
            current = getattr(self, f.name)

            if isinstance(current, BaseDataclass):      # nested object
                current.update(value)
            elif get_origin(hints[f.name]) is dict:     # dict of objects
                item_type = get_args(hints[f.name])[1]
                for key, item in value.items():
                    current.setdefault(key, item_type()).update(item)
            else:
                setattr(self, f.name, value)
