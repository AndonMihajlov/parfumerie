import React from 'react';
import styles from './CompareBar.module.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Crect width='60' height='60' fill='%23f5f0ea'/%3E%3C/svg%3E";

export default function CompareBar({ items, onRemove, onCompare, onClear }) {
  if (items.length === 0) return null;

  return (
    <div className={styles.bar}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.label}>Compare ({items.length}/3)</span>
          <div className={styles.slots}>
            {items.map(p => (
              <div key={p.id} className={styles.slot}>
                <img
                  src={p.image_url || PLACEHOLDER}
                  alt={p.name}
                  className={styles.slotImg}
                  onError={e => { e.target.onerror = null; e.target.src = PLACEHOLDER; }}
                />
                <span className={styles.slotName}>{p.name}</span>
                <button className={styles.removeBtn} onClick={() => onRemove(p.id)} aria-label="Remove">×</button>
              </div>
            ))}
            {Array.from({ length: 3 - items.length }).map((_, i) => (
              <div key={`empty-${i}`} className={styles.slotEmpty}>
                <span>+</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.right}>
          <button className={styles.clearBtn} onClick={onClear}>Clear</button>
          <button
            className={styles.compareBtn}
            onClick={onCompare}
            disabled={items.length < 2}
          >
            Compare Now →
          </button>
        </div>
      </div>
    </div>
  );
}
