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

const SECTIONS_LOAD = [
    { to: 0.5769, colour: '#2e7d32' }, // rated/max = 7500/13000 = 0.5769
    { to: 0.75, colour: '#fbc02d' },
    { to: 1, colour: '#d32f2f' },
];

const SECTIONS_SOC = [
    { to: 0.33, colour: '#d32f2f' },
    { to: 0.67, colour: '#fbc02d' },
    { to: 1, colour: '#2e7d32' },
];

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
                    <div className={styles.tile}>
                        <Gauge maxValue={100} minValue={0} currValue={batterySoc} footerText={`State of Charge: ${(batterySoc).toFixed(2)} %`} sections={SECTIONS_SOC}></Gauge>
                        <div>
                            Time until charged: null
                        </div>
                    </div>
                </DashboardTile>
                <DashboardTile>
                    <div className={styles.tile}>
                        <Gauge maxValue={13000} minValue={0} currValue={houseLoad} footerText={`House Load: ${(houseLoad / 1000).toFixed(2)} kW`} sections={SECTIONS_LOAD}></Gauge>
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