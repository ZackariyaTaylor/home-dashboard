import styles from "./DashboardTile.module.css"

interface DashboardTileProps {
  children: React.ReactNode;
}


function DashboardTile({children}: DashboardTileProps) {
    return (
        <div className={styles.dashboardTile}>
            {children}
        </div>
    )
}

export default DashboardTile;