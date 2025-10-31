import React, { useState } from 'react';
import styles from './Profile.module.css';
import useStore from '../store';
import { FiUser, FiBarChart2, FiBell, FiLayers, FiSettings } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const StatBox = ({ label, value, unit }) => (
  <div className={styles.statBox}>
    <span className={styles.statValue}>{value}{unit && <span className={styles.statUnit}> {unit}</span>}</span>
    <span className={styles.statLabel}>{label}</span>
  </div>
);

const Profile = () => {
  const { level, xp, sweatTokens, challenges, username } = useStore();
  const [notifications, setNotifications] = useState(true);
  const navigate = useNavigate();

  const completedCount = challenges.daily.filter(c => c.completed).length +
                         challenges.weekly.filter(c => c.completed).length +
                         challenges.seasonal.filter(c => c.completed).length;
                         
  const recentActivity = [
      { id: 1, text: "Completed: 'Daily Step Goal'", type: 'challenge' },
      { id: 2, text: "Redeemed: '20% Off Voucher'", type: 'reward' },
      { id: 3, text: "Leveled Up to LVL 3!", type: 'milestone' },
  ]

  return (
    <div className={styles.profileContainer}>
      <header className={styles.header}>
        <div className={styles.avatarContainer}>
            <FiUser className={styles.avatar} />
        </div>
        <h1 className={styles.username}>{username}</h1>
        <p className={styles.userTitle}>Level {level} Net-Runner</p>
      </header>

      <section className={`${styles.hudCard} ${styles.statsOverview}`}>
          <StatBox label="Experience" value={xp} unit="XP" />
          <StatBox label="Challenges Done" value={completedCount} />
          <StatBox label="Tokens Earned" value={sweatTokens + 500} />
      </section>

      <section className={styles.mainContent}>
        <div className={styles.hudCard}>
            <h2 className={styles.cardTitle}><FiLayers /> Recent Activity</h2>
            <ul className={styles.activityList}>
                {recentActivity.map(item => (
                    <li key={item.id} className={`${styles.activityItem} ${styles[item.type]}`}>
                        {item.text}
                    </li>
                ))}
            </ul>
        </div>

        <div className={styles.hudCard}>
            <h2 className={styles.cardTitle}><FiBell /> System Settings</h2>
            <div className={styles.settingRow}>
              <label htmlFor="notifications">Push Notifications</label>
              <div className={styles.toggleSwitch}>
                <input 
                  type="checkbox" 
                  id="notifications" 
                  checked={notifications} 
                  onChange={() => setNotifications(!notifications)} 
                />
                <span className={styles.slider}></span>
              </div>
            </div>
             <button className={styles.settingsButton} onClick={() => navigate('/settings')}>
                <FiSettings />
                <span>Go to Settings</span>
            </button>
        </div>
      </section>
    </div>
  );
};

export default Profile;
