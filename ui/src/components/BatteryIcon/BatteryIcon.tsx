import clsx from "clsx";
import styles from "./BatteryIcon.module.css"

interface BatteryIconProps {
    stateOfCharge: number;
}

function BatteryIcon({ stateOfCharge }: BatteryIconProps) {
    if (stateOfCharge > 99.8) {
        stateOfCharge = 100
    }
    return (
        <div className={styles.batteryIcon}>
            <div
                className={clsx(styles.chargeIndicator, {
                    [styles.batterySocHigh]: stateOfCharge > 75,
                    [styles.batterySocMedium]: stateOfCharge > 50 && stateOfCharge <= 75,
                    [styles.batterySocLow]: stateOfCharge <= 50,
                })}
                style={{ width: `${Math.min(100, Math.max(0, stateOfCharge))}%` }}
            >
            </div>
            <p className={styles.batteryLevelText}>{stateOfCharge.toFixed(1)}%</p>
        </div>
    );
}

export default BatteryIcon;