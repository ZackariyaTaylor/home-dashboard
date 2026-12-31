import { Link } from "react-router";
import styles from "./NavBar.module.css"

function NavBar() {
    return (
        <div className={styles.navbar}>
            <Link to="/">Home</Link>
            <Link to="/energy">Energy</Link>
            <Link to="/ac">AC</Link>
        </div>
    )
}

export default NavBar;