import React, { useState } from 'react';
import styles from './Settings.module.css';
import useStore from '../store';
import { FiSave, FiCamera, FiUser } from 'react-icons/fi';

const Settings = () => {
  const { username, setUsername } = useStore();
  const [newUsername, setNewUsername] = useState(username);
  const [avatar, setAvatar] = useState('https://i.pravatar.cc/150?u=a042581f4e29026704d');

  const handleUsernameChange = (e) => {
    setNewUsername(e.target.value);
  };

  const handleAvatarChange = () => {
    // In a real app, this would open a file picker
    // For now, we'll just cycle through a few placeholder images
    const newAvatar = `https://i.pravatar.cc/150?u=${Math.random()}`;
    setAvatar(newAvatar);
  };

  const handleSave = () => {
    setUsername(newUsername);
    // In a real app, you would also save the avatar URL
    alert('Settings saved!');
  };

  return (
    <div className={styles.settingsContainer}>
      <h1 className={styles.title}>Profile Settings</h1>

      <div className={styles.avatarSection}>
        <div className={styles.avatarWrapper}>
          <img src={avatar} alt="User Avatar" className={styles.avatar} />
          <button className={styles.changeAvatarButton} onClick={handleAvatarChange}>
            <FiCamera />
          </button>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="username" className={styles.label}>
          <FiUser />
          Username
        </label>
        <input
          type="text"
          id="username"
          className={styles.input}
          value={newUsername}
          onChange={handleUsernameChange}
        />
      </div>

      <button className={styles.saveButton} onClick={handleSave}>
        <FiSave />
        Save Changes
      </button>
    </div>
  );
};

export default Settings;
