import React from 'react';
import styles from './Home.module.css';
import useStore from '../store';
import { useNavigate } from 'react-router-dom';
import { FiZap, FiAward, FiUser, FiActivity, FiShield, FiTrendingUp, FiGitBranch } from 'react-icons/fi';

const StatCard = ({ icon, label, value, unit }) => (
  <div className={styles.statCard}>
    <div className={styles.statIconWrapper}>{icon}</div>
    <div className={styles.statInfo}>
      <span className={styles.statValue}>{value}{unit && <span className={styles.statUnit}> {unit}</span>}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  </div>
);

const MissionButton = ({ icon, label, path }) => {
    const navigate = useNavigate();
    return (
        <button className={styles.missionButton} onClick={() => navigate(path)}>
            {icon}
            <span>{label}</span>
        </button>
    );
}

const Home = () => {
  const { level, xp, sweatTokens } = useStore();
  const xpToNextLevel = 1000;
  const xpPercentage = (xp / xpToNextLevel) * 100;
  const dailyStreak = 5; // Placeholder for now

  return (
    <div className={styles.dashboardContainer}>
      <header className={styles.header}>
        <div className={styles.profileHeader}>
            <FiUser className={styles.profileIcon}/>
            <div>
                <h1 className={styles.title}>Operator_7</h1>
                <p className={styles.subtitle}>Welcome to your Dashboard</p>
            </div>
        </div>
        <div className={styles.levelProgress}>
            <div className={styles.levelInfo}>
                <span>LVL {level}</span>
                <span>{xp} / {xpToNextLevel} XP</span>
            </div>
            <div className={styles.progressBar}>
                <div className={styles.xpBarFill} style={{ width: `${xpPercentage}%` }}></div>
            </div>
        </div>
      </header>

      <section className={`${styles.hudCard} ${styles.statsGrid}`}>
          <StatCard icon={<FiZap />} label="XP" value={xp} />
          <StatCard icon={<FiAward />} label="Tokens" value={sweatTokens} />
          <StatCard icon={<FiTrendingUp />} label="Level" value={level} />
          <StatCard icon={<FiGitBranch />} label="Streak" value={`${dailyStreak} days`} />
      </section>

      <section className={`${styles.hudCard} ${styles.missionControl}`}>
          <h2 className={styles.cardTitle}>Mission Control</h2>
          <div className={styles.missionGrid}>
              <MissionButton icon={<FiActivity />} label="Track Workout" path="/exercise" />
              <MissionButton icon={<FiShield />} label="Log Diet" path="/diet" />
              <MissionButton icon={<FiZap />} label="View Challenges" path="/challenges" />
              <MissionButton icon={<FiAward />} label="Claim Rewards" path="/rewards" />
              <MissionButton icon={<FiTrendingUp />} label="Leaderboard" path="/leaderboard" />
          </div>
      </section>
    </div>
  );
};

export default Home;
