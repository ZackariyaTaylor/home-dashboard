import Gauge from "../Gauge/Gauge";
import styles from "./EnergyFlow.module.css";

interface EnergyFlowProps {
    solarInW: number;
    houseLoadW: number;
    batteryW: number;
}

function EnergyFlow({solarInW, houseLoadW, batteryW}: EnergyFlowProps) {
    return (
        <div className={styles.energyFlow}>
            <Gauge maxValue={13000} minValue={0} currValue={houseLoadW}></Gauge>
            <p>Solar input: {(solarInW/1000).toFixed(2)} kW</p>
            <p>{batteryW > 0 ? (<>Battery discharging</>) : (<>Battery charging</>)}: {Math.abs(batteryW/1000).toFixed(2)} kW</p>
        </div>
    )
}

export default EnergyFlow;