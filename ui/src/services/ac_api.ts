
export interface AirConditionerInfo {
  countDownToOff: number | null;
  countDownToOn: number | null;
  fan: string | null;
  mode: string | null;
  name: string | null;
  state: string | null;
}

export interface AirConditionerZone {
  name: string | null;
  error: number | null;
  measuredTemp: number | null;
  setTemp: number | null;
  state: string | null;
}

export interface AirConditionerStatus {
  info: AirConditionerInfo;
  zones: Record<string, AirConditionerZone>;
}

export async function getAcStatus(acUnit: string): Promise<AirConditionerStatus> {
  const response = await fetch(`/air-conditioning/status/${acUnit}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to get AC status for ${acUnit}: ${errorText}`);
  }

  const data = await response.json();
  return data;
}

export async function setAcState(acUnit: string, state: string) {
  const response = await fetch(`http://192.168.1.162:8001/air-conditioning/status/${acUnit}/${state}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to set AC status for ${acUnit}: ${errorText}`);
  }
}