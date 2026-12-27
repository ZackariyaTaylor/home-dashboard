
interface EnergyFlowProps {
    solarInW: number;
    houseLoadW: number;
    batteryW: number;
}

function EnergyFlow({solarInW, houseLoadW, batteryW}: EnergyFlowProps) {
    return (
        <div>
            <h1>Solar input: {solarInW.toFixed(0)}W</h1>
            <h1>House load: {houseLoadW.toFixed(0)}W</h1>
            <h1>{batteryW > 0 ? (<>Battery discharging</>) : (<>Battery charging</>)}: {Math.abs(batteryW).toFixed(0)}W</h1>
        </div>
    )
}

export default EnergyFlow;