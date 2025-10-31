import React from 'react';
import styles from './Leaderboard.module.css';
import useStore from '../store';

const Leaderboard = () => {
  const { users } = useStore();

  // Add the current user to the list of users if not already present
  const currentUser = {
    id: 'current-user',
    name: 'Operator_7',
    xp: useStore.getState().xp,
    level: useStore.getState().level,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' // Placeholder avatar
  };

  const allUsers = [...users, currentUser].sort((a, b) => b.xp - a.xp);

  return (
    <div className={styles.leaderboardContainer}>
      <h1 className={styles.title}>Leaderboard</h1>
      <ol className={styles.leaderboardList}>
        {allUsers.map((user, index) => (
          <li key={user.id} className={styles.leaderboardItem}>
            <span className={styles.rank}>{index + 1}</span>
            <img src={user.avatar} alt={`${user.name}'s avatar`} className={styles.avatar} />
            <div className={styles.userInfo}>
              <p className={styles.username}>{user.name}</p>
              <p className={styles.userLevel}>Level {user.level}</p>
            </div>
            <span className={styles.xp}>{user.xp} XP</span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Leaderboard;
