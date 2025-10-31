import React from 'react';
import styles from './Diet.module.css';
import { FiPlusCircle, FiZap, FiTarget } from 'react-icons/fi';

const MealCard = ({ mealName, items, calories }) => (
    <div className={styles.mealCard}>
        <div className={styles.mealHeader}>
            <h3 className={styles.mealName}>{mealName}</h3>
            <span className={styles.mealCalories}>{calories} Cal</span>
        </div>
        <ul className={styles.mealItems}>
            {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
        <button className={styles.addButton}><FiPlusCircle /> Add Item</button>
    </div>
);

const Diet = () => {
  return (
    <div className={styles.dietContainer}>
      <header className={styles.header}>
        <h1 className={styles.mainTitle}>Nutrition Log</h1>
      </header>

      <section className={`${styles.hudCard} ${styles.dailyTotals}`}>
        <div className={styles.totalItem}>
            <span className={styles.totalValue}>1,850</span>
            <span className={styles.totalLabel}>Calories</span>
        </div>
        <div className={styles.totalItem}>
            <FiTarget className={styles.totalIcon} />
            <span className={styles.totalValue}>2,200</span>
            <span className={styles.totalLabel}>Target</span>
        </div>
        <div className={styles.totalItem}>
            <FiZap className={styles.totalIcon} />
            <span className={styles.totalValue}>+350</span>
            <span className={styles.totalLabel}>Net</span>
        </div>
      </section>
      
      <section className={styles.mealsGrid}>
        <MealCard mealName="Breakfast" items={['Oatmeal', 'Berries', 'Protein Shake']} calories={450} />
        <MealCard mealName="Lunch" items={['Grilled Chicken Salad', 'Vinaigrette']} calories={600} />
        <MealCard mealName="Dinner" items={['Salmon', 'Quinoa', 'Asparagus']} calories={800} />
        <MealCard mealName="Snacks" items={['Apple', 'Almonds']} calories={250} />
      </section>
    </div>
  );
};

export default Diet;
