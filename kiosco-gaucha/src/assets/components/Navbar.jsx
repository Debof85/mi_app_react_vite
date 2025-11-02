import { FaBars, FaMapMarkerAlt, FaSearch, FaUser, FaShoppingCart } from 'react-icons/fa';
import styles from '../styles/Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.left}>
        <FaBars className={styles.icon} />
        <span className={styles.logo}>Gaucha</span>
        <FaMapMarkerAlt className={styles.icon} />
        <span className={styles.location}>Resistencia ▼</span>
      </div>

      <div className={styles.center}>
        <div className={styles.searchBox}>
          <input type="text" placeholder="Buscar productos en Gaucha" />
          <FaSearch className={styles.searchIcon} />
        </div>
      </div>

      <div className={styles.right}>
        <FaUser className={styles.icon} />
        <span className={styles.login}>Ingreso</span>
        <FaShoppingCart className={styles.icon} />
      </div>
    </nav>
  );
}