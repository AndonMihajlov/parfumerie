import React from 'react';
import styles from './RecentlyViewed.module.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect width='120' height='120' fill='%23f5f0ea'/%3E%3C/svg%3E";

export default function RecentlyViewed({ items, onView }) {
  if (!items || items.length === 0) return null;

  return (
    <section className={styles.section}>
      <h3 className={styles.title}>Recently Viewed</h3>
      <div className={styles.track}>
        {items.map(p => (
          <button key={p.id} className={styles.item} onClick={() => onView(p)}>
            <div className={styles.imgWrap}>
              <img
                src={p.image_url || PLACEHOLDER}
                alt={p.name}
                className={styles.img}
                onError={e => { e.target.onerror = null; e.target.src = PLACEHOLDER; }}
              />
            </div>
            <p className={styles.brand}>{p.brand}</p>
            <p className={styles.name}>{p.name}</p>
            <p className={styles.price}>${parseFloat(p.price).toFixed(2)}</p>
          </button>
        ))}
      </div>
    </section>
  );
}
