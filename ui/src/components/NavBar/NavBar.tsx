import { Link } from "react-router";
import styles from "./NavBar.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBolt, faHome, faSnowflake } from '@fortawesome/free-solid-svg-icons';

function NavBar() {
    return (
        <div className={styles.navbar}>
            <Link to="/"><FontAwesomeIcon icon={faHome} size="2x"/></Link>
            <Link to="/energy"><FontAwesomeIcon icon={faBolt} size="2x"/></Link>
            <Link to="/ac"><FontAwesomeIcon icon={faSnowflake} size="2x"/></Link>
        </div>
    )
}

export default NavBar;