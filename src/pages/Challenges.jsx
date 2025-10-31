import { useState, useEffect } from 'react';
import styles from './Challenges.module.css';
import { FiZap, FiUsers, FiPlusCircle } from 'react-icons/fi';

const ChallengeCard = ({ challenge }) => {
  const progress = challenge.progress || 0;
  const goal = challenge.goal || 1;
  const progressPercentage = (progress / goal) * 100;

  return (
    <div className={`${styles.hudCard} ${challenge.completed ? styles.completed : ''}`}>
      <div className={styles.cardHeader}>
        <h3 className={styles.cardTitle}>{challenge.title}</h3>
        {!challenge.completed && (
          <button 
            className={styles.completeButton}
          >
            Log
          </button>
        )}
      </div>
      <p className={styles.rewardText}>
        {challenge.description}
      </p>
      {!challenge.completed && (
        <div className={styles.progressContainer}>
          <div className={styles.progressBar}>
            <div className={styles.progressBarFill} style={{ width: `${progressPercentage}%` }}></div>
          </div>
          <span className={styles.progressLabel}>{progress} / {goal}</span>
        </div>
      )}
      {challenge.completed && (
        <p className={styles.completedText}>Objective Complete</p>
      )}
    </div>
  );
};

const Challenges = () => {
  const [challenges, setChallenges] = useState([]);
  const [activeTab, setActiveTab] = useState('p2c');

  useEffect(() => {
    const fetchChallenges = async () => {
      try {
        const response = await fetch('/api/challenges');
        const data = await response.json();
        setChallenges(data);
      } catch (error) {
        console.error('Error fetching challenges:', error);
      }
    };

    fetchChallenges();
  }, []);

  return (
    <div className={styles.challengesContainer}>
      <header className={styles.header}>
        <h1 className={styles.mainTitle}>Challenge Terminal</h1>
        <div className={styles.tabs}>
          <button 
            className={`${styles.tabButton} ${activeTab === 'p2c' ? styles.active : ''}`}
            onClick={() => setActiveTab('p2c')}
          >
            <FiZap /> P2C AI Coach
          </button>
          <button 
            className={`${styles.tabButton} ${activeTab === 'p2p' ? styles.active : ''}`}
            onClick={() => setActiveTab('p2p')}
          >
            <FiUsers /> P2P Duels
          </button>
        </div>
      </header>

      {activeTab === 'p2c' && (
        <section id="p2c-challenges">
          <section className={styles.challengeSection}>
            <h2 className={styles.sectionTitle}>Daily Directives</h2>
            <div className={styles.cardGrid}>
              {challenges.map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} />
              ))}
            </div>
          </section>
        </section>
      )}

      {activeTab === 'p2p' && (
        <section id="p2p-challenges" className={styles.p2pSection}>
            <div className={styles.p2pHeader}>
                <h2 className={styles.sectionTitle}>Active P2P Duels</h2>
                <button className={styles.createChallengeBtn}>
                    <FiPlusCircle /> Create Challenge
                </button>
            </div>
          <p className={styles.comingSoon}>P2P Challenges are coming soon. Stay tuned, Operator!</p>
          {/* P2P challenge listings will go here */}
        </section>
      )}
    </div>
  );
};

export default Challenges;
