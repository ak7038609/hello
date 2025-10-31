import React from 'react';
import styles from './Missions.module.css';
import useStore from '../store';
import { FiZap, FiAward, FiCheckCircle } from 'react-icons/fi';

const Missions = () => {
  const { missions, completeMission } = useStore();

  return (
    <div className={styles.missionsContainer}>
      <h1 className={styles.title}>Missions</h1>
      <div className={styles.missionsList}>
        {missions.map((mission) => (
          <div key={mission.id} className={`${styles.missionCard} ${mission.completed ? styles.completed : ''}`}>
            <div className={styles.missionInfo}>
              <h2 className={styles.missionTitle}>{mission.title}</h2>
              <p className={styles.missionDescription}>{mission.description}</p>
            </div>
            <div className={styles.missionRewards}>
              <span className={styles.reward}><FiZap /> {mission.xp} XP</span>
              <span className={styles.reward}><FiAward /> {mission.tokens} Tokens</span>
            </div>
            {!mission.completed ? (
              <button className={styles.completeButton} onClick={() => completeMission(mission.id)}>
                Complete Mission
              </button>
            ) : (
              <div className={styles.completedTag}>
                <FiCheckCircle />
                Completed
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Missions;
