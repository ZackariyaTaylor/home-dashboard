import { useEffect, useState } from 'react';
import { getSolarSystemStatus } from "../../services/energy_monitor_api";
import ChartPanel from "../../components/ChartPanel/ChartPanel";
import styles from "./EnergyDashboard.module.css";
import DashboardTile from "../../components/DashboardTile/DashboardTile";
import Gauge from "../../components/Gauge/Gauge";

const formatter = new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "medium",
});

function EnergyDashboard() {
    const [batterySoc, setBatterySoc] = useState(0);
    const [solarInW, setSolarInW] = useState(0);
    const [houseLoad, setHouseLoad] = useState(0);
    const [batteryW, setBatteryW] = useState(0);
    const [lastUpdated, setLastUpdated] = useState<number | null>(null);

    useEffect(() => {
        let cancelled = false;
        let timer: ReturnType<typeof setTimeout>;

        async function poll() {
            try {
                const status = await getSolarSystemStatus();
                if (cancelled) return;

                setBatterySoc(status.battery_soc);
                setSolarInW(status.solarinverter_w);
                setHouseLoad(status.load_w);
                setBatteryW(status.battery_w);
                setLastUpdated(status.timestamp * 1000);
            } catch (error) {
                console.error("Failed to fetch solar system status", error);
            }

            if (!cancelled) {
                timer = setTimeout(poll, 10_000);
            }
        }

        poll();

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, []);

    return (
        <div className={styles.energyDashboard}>
            <h1>Energy Dashboard</h1>
            <div className={styles.topHalfDashboard}>
                <DashboardTile>
                    <Gauge maxValue={100} minValue={0} currValue={batterySoc} footerText={`State of Charge: ${(batterySoc).toFixed(2)} %`}></Gauge>
                </DashboardTile>
                <DashboardTile>
                    <div className={styles.energyFlow}>
                        <Gauge maxValue={13000} minValue={0} currValue={houseLoad} footerText={`House Load: ${(houseLoad/1000).toFixed(2)} kW`}></Gauge>
                        <div>
                            <p>Solar Input: {(solarInW / 1000).toFixed(2)} kW</p>
                            <p>{batteryW > 0 ? (<>Battery Discharging</>) : (<>Battery Charging</>)}: {Math.abs(batteryW / 1000).toFixed(2)} kW</p>
                        </div>
                    </div>
                </DashboardTile>
            </div>
            <div className={styles.bottomHalfDashboard}>
                <DashboardTile>
                    <ChartPanel></ChartPanel>
                </DashboardTile>
            </div>
            <div className={styles.lastUpdated}>
                    Last updated: {" "}
                    {lastUpdated === null ? "never" : <time dateTime={new Date(lastUpdated).toISOString()}>
                        {formatter.format(lastUpdated)}
                    </time>}
            </div>
        </div>
    )
}

export default EnergyDashboard;