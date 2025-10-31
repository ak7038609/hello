import { NavLink } from 'react-router-dom';
import styles from './BottomNav.module.css';
import { FiGrid, FiZap, FiAward, FiUser, FiFlag } from 'react-icons/fi';

const BottomNav = () => {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} end>
        <FiGrid className={styles.icon} />
        <span className={styles.label}>Dashboard</span>
      </NavLink>
      <NavLink to="/challenges" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
        <FiZap className={styles.icon} />
        <span className={styles.label}>Challenges</span>
      </NavLink>
      <NavLink to="/missions" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
        <FiFlag className={styles.icon} />
        <span className={styles.label}>Missions</span>
      </NavLink>
      <NavLink to="/rewards" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
        <FiAward className={styles.icon} />
        <span className={styles.label}>Prize Vault</span>
      </NavLink>
      <NavLink to="/profile" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>
        <FiUser className={styles.icon} />
        <span className={styles.label}>Data Stream</span>
      </NavLink>
    </nav>
  );
};

export default BottomNav;
