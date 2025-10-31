import React from 'react';
import styles from './Exercise.module.css';
import { FiPlus, FiClock, FiZap, FiChevronsRight } from 'react-icons/fi';

const RecentWorkout = ({ type, duration, xp }) => (
    <div className={styles.recentWorkout}>
        <div className={styles.workoutInfo}>
            <span className={styles.workoutType}>{type}</span>
            <span className={styles.workoutDetails}>
                <FiClock /> {duration} mins
            </span>
            <span className={styles.workoutDetails}>
                <FiZap /> +{xp} XP
            </span>
        </div>
        <FiChevronsRight className={styles.workoutArrow} />
    </div>
);

const Exercise = () => {
  return (
    <div className={styles.exerciseContainer}>
      <header className={styles.header}>
        <h1 className={styles.mainTitle}>Workout Tracker</h1>
      </header>

      <section className={`${styles.hudCard} ${styles.logWorkout}`}>
          <h2 className={styles.cardTitle}>Log New Activity</h2>
          <div className={styles.logForm}>
            <select className={styles.logInput}>
                <option>Running</option>
                <option>Weightlifting</option>
                <option>Cycling</option>
                <option>Yoga</option>
            </select>
            <input type="number" placeholder="Duration (mins)" className={styles.logInput} />
            <button className={styles.logButton}><FiPlus /> Log Workout</button>
          </div>
      </section>

      <section className={`${styles.hudCard} ${styles.recentActivity}`}>
        <h2 className={styles.cardTitle}>Recent Activity</h2>
        <div className={styles.workoutsList}>
            <RecentWorkout type="Weightlifting" duration={60} xp={150} />
            <RecentWorkout type="Running" duration={30} xp={75} />
            <RecentWorkout type="Yoga" duration={45} xp={100} />
        </div>
      </section>
    </div>
  );
};

export default Exercise;
