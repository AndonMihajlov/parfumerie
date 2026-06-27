import React from 'react';
import styles from './SkeletonCard.module.css';

export default function SkeletonCard() {
  return (
    <div className={styles.card}>
      <div className={`${styles.shimmer} ${styles.img}`} />
      <div className={styles.body}>
        <div className={`${styles.shimmer} ${styles.line} ${styles.short}`} />
        <div className={`${styles.shimmer} ${styles.line} ${styles.long}`} />
        <div className={`${styles.shimmer} ${styles.line} ${styles.medium}`} />
        <div className={`${styles.shimmer} ${styles.line} ${styles.medium}`} />
        <div className={styles.footer}>
          <div className={`${styles.shimmer} ${styles.price}`} />
          <div className={`${styles.shimmer} ${styles.btn}`} />
        </div>
      </div>
    </div>
  );
}
