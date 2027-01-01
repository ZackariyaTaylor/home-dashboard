export interface SolarSystemStatus {
    battery_in_wh_today: number;
    battery_in_wh_total: number;
    battery_out_wh_today: number;
    battery_out_wh_total: number;
    battery_soc: number;
    battery_w: number;
    fault_code: number;
    fault_ts: number;
    gen_status: number;
    grid_in_wh_today: number;
    grid_in_wh_total: number;
    grid_out_wh_today: number;
    grid_out_wh_total: number;
    grid_w: number;
    load_w: number;
    load_wh_today: number;
    load_wh_total: number;
    shunt_w: number;
    solar_wh_today: number;
    solar_wh_total: number;
    solarinverter_w: number;
    timestamp: number; // Unix time in seconds
}

export async function getSolarSystemStatus(): Promise<SolarSystemStatus> {
    const response = await fetch(`/api/solar-system/status`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to get solar system status: ${errorText}`);
    }

    const data = await response.json();
    return data;
}