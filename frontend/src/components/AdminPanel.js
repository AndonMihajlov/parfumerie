import React from 'react';
import styles from './AdminPanel.module.css';

export default function AdminPanel({ perfumes, onAdd }) {
  const total = perfumes.length;
  const inStock = perfumes.filter(p => p.in_stock).length;
  const outOfStock = total - inStock;
  const avgPrice = total > 0
    ? (perfumes.reduce((s, p) => s + parseFloat(p.price), 0) / total).toFixed(2)
    : '0.00';

  return (
    <div className={styles.panel}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statNum}>{total}</span>
          <span className={styles.statLabel}>Total Perfumes</span>
        </div>
        <div className={styles.stat}>
          <span className={`${styles.statNum} ${styles.green}`}>{inStock}</span>
          <span className={styles.statLabel}>In Stock</span>
        </div>
        <div className={styles.stat}>
          <span className={`${styles.statNum} ${styles.red}`}>{outOfStock}</span>
          <span className={styles.statLabel}>Out of Stock</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statNum}>${avgPrice}</span>
          <span className={styles.statLabel}>Avg Price</span>
        </div>
      </div>
      <button className={styles.addBtn} onClick={onAdd}>+ Add New Perfume</button>
    </div>
  );
}
