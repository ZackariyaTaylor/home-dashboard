import BatteryIcon from "../../components/BatteryIcon/BatteryIcon";
import { useEffect, useState } from 'react';
import { getSolarSystemStatus } from "../../services/energy_monitor_api";
import ChartPanel from "../../components/ChartPanel/ChartPanel";
import styles from "./EnergyDashboard.module.css";
import EnergyFlow from "../../components/EnergyFlow/EnergyFlow";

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
            <div className={styles.topHalfDashboard}>
                <BatteryIcon stateOfCharge={batterySoc} />
            </div>
            <div className={styles.bottomHalfDashboard}>
                <EnergyFlow solarInW={solarInW} houseLoadW={houseLoad} batteryW={batteryW} />
                <ChartPanel />
            </div>
            <div className={styles.lastUpdated}>
                <p>
                    Last updated: {" "}
                    {lastUpdated === null ? "Never" : <time dateTime={new Date(lastUpdated).toISOString()}>
                        {formatter.format(lastUpdated)}
                    </time>}
                </p>
            </div>
        </div>
    )
}

export default EnergyDashboard;