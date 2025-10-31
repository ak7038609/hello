import React, { useState } from 'react';
import styles from './Rewards.module.css';
import useStore from '../store';
import { FiGift, FiTag, FiAward } from 'react-icons/fi';

const RewardCard = ({ reward, onRedeem, disabled, currency }) => (
  <div className={`${styles.hudCard} ${disabled ? styles.disabled : ''}`}>
    <div className={styles.cardHeader}>
      <h2 className={styles.rewardName}>{reward.name}</h2>
      <span className={styles.rewardType}>{reward.tier}</span>
    </div>
    <p className={styles.rewardDescription}>{reward.description}</p>
    <div className={styles.cardFooter}>
      <div className={styles.costContainer}>
        <span className={styles.costAmount}>{reward.cost}</span>
        <span className={styles.costLabel}>{currency}</span>
      </div>
      <button 
        className={styles.redeemButton}
        onClick={() => onRedeem(reward.cost)}
        disabled={disabled}
      >
        Redeem
      </button>
    </div>
  </div>
);

const Rewards = () => {
  const { sweatTokens, tickets, addSweatTokens } = useStore();
  const [activeTab, setActiveTab] = useState('tier1');

  const virtualRewards = [
    { id: 1, name: 'Cyber Avatar Frame', description: 'A neon frame for your profile.', cost: 150, tier: 'Virtual' },
    { id: 2, name: 'Achievement Badge: Runner', description: 'Unlock the elite runner badge.', cost: 300, tier: 'Virtual' },
  ];

  const brandVouchers = [
    { id: 3, name: 'GymShark Voucher', description: '20% off your next order.', cost: 2000, tier: 'Voucher' },
    { id: 4, name: 'MyProtein Discount', description: '$10 off whey protein.', cost: 1500, tier: 'Voucher' },
  ];
  
  const grandPrizes = [
      { id: 5, name: 'Sponsored Retreat Ticket', description: 'Entry to win a fitness retreat.', cost: 1, tier: 'Raffle' },
  ];

  const handleRedeem = (cost) => {
    if (sweatTokens >= cost) {
      addSweatTokens(-cost);
    } else {
      alert('Insufficient Sweat Tokens!');
    }
  };

  const handleTicketRedeem = (cost) => {
    // Dummy function for ticket redemption
    if (tickets >= cost) {
        alert('You have entered the raffle!');
    } else {
        alert('Insufficient Tickets!');
    }
  }

  return (
    <div className={styles.rewardsContainer}>
        <header className={styles.header}>
            <h1 className={styles.mainTitle}>Prize Vault</h1>
            <div className={styles.tokenDisplay}>
                <div>
                    <span className={styles.tokenCount}>{sweatTokens}</span>
                    <span className={styles.tokenLabel}>Sweat Tokens</span>
                </div>
                <div>
                    <span className={styles.tokenCount}>{tickets}</span>
                    <span className={styles.tokenLabel}>C-Tickets</span>
                </div>
            </div>
        </header>

        <div className={styles.tabs}>
            <button className={`${styles.tabButton} ${activeTab === 'tier1' ? styles.active : ''}`} onClick={() => setActiveTab('tier1')}><FiGift /> Virtual Rewards</button>
            <button className={`${styles.tabButton} ${activeTab === 'tier2' ? styles.active : ''}`} onClick={() => setActiveTab('tier2')}><FiTag /> Brand Vouchers</button>
            <button className={`${styles.tabButton} ${activeTab === 'tier3' ? styles.active : ''}`} onClick={() => setActiveTab('tier3')}><FiAward /> Grand Prizes</button>
        </div>

        <div className={styles.rewardsGrid}>
            {activeTab === 'tier1' && virtualRewards.map(reward => (
                <RewardCard key={reward.id} reward={reward} onRedeem={handleRedeem} disabled={sweatTokens < reward.cost} currency="ST" />
            ))}
            {activeTab === 'tier2' && brandVouchers.map(reward => (
                <RewardCard key={reward.id} reward={reward} onRedeem={handleRedeem} disabled={sweatTokens < reward.cost} currency="ST" />
            ))}
            {activeTab === 'tier3' && grandPrizes.map(reward => (
                <RewardCard key={reward.id} reward={reward} onRedeem={handleTicketRedeem} disabled={tickets < reward.cost} currency="Ticket"/>
            ))}
        </div>
    </div>
  );
};

export default Rewards;
