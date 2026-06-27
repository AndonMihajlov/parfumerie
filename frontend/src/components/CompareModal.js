import React from 'react';
import StarRating from './StarRating';
import styles from './CompareModal.module.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23f5f0ea'/%3E%3C/svg%3E";

function Row({ label, children }) {
  return (
    <tr className={styles.tr}>
      <td className={styles.rowLabel}>{label}</td>
      {children}
    </tr>
  );
}

export default function CompareModal({ items, onClose }) {
  if (!items.length) return null;

  const minPrice = Math.min(...items.map(p => parseFloat(p.price)));

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>Compare Fragrances</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <tbody>
              {/* Images */}
              <tr>
                <td className={styles.rowLabel}></td>
                {items.map(p => (
                  <td key={p.id} className={styles.cell}>
                    <img
                      src={p.image_url || PLACEHOLDER}
                      alt={p.name}
                      className={styles.img}
                      onError={e => { e.target.onerror = null; e.target.src = PLACEHOLDER; }}
                    />
                  </td>
                ))}
              </tr>
              {/* Name */}
              <tr className={styles.nameRow}>
                <td className={styles.rowLabel}></td>
                {items.map(p => (
                  <td key={p.id} className={styles.cell}>
                    <p className={styles.brand}>{p.brand}</p>
                    <p className={styles.name}>{p.name}</p>
                  </td>
                ))}
              </tr>
              {/* Price */}
              <Row label="Price">
                {items.map(p => {
                  const isBest = parseFloat(p.price) === minPrice;
                  return (
                    <td key={p.id} className={`${styles.cell} ${isBest ? styles.bestValue : ''}`}>
                      <span className={`${styles.priceVal} ${isBest ? styles.bestPriceVal : ''}`}>
                        ${parseFloat(p.price).toFixed(2)}
                      </span>
                      {isBest && <span className={styles.bestTag}>Best Value</span>}
                      {p.is_on_sale && p.original_price && (
                        <span className={styles.origPrice}>${parseFloat(p.original_price).toFixed(2)}</span>
                      )}
                    </td>
                  );
                })}
              </Row>
              {/* Rating */}
              <Row label="Rating">
                {items.map(p => {
                  const r = parseFloat(p.avg_rating ?? p.rating ?? 0);
                  return (
                    <td key={p.id} className={styles.cell}>
                      <StarRating rating={r} size="sm" showNumber={false} />
                      <span className={styles.ratingNum}>{r.toFixed(1)}</span>
                      {p.review_count > 0 && <span className={styles.revCount}>({p.review_count})</span>}
                    </td>
                  );
                })}
              </Row>
              {/* Category */}
              <Row label="Category">
                {items.map(p => <td key={p.id} className={styles.cell}>{p.category}</td>)}
              </Row>
              {/* Family */}
              <Row label="Fragrance Family">
                {items.map(p => <td key={p.id} className={styles.cell}>{p.scent_family || '—'}</td>)}
              </Row>
              {/* Volume */}
              <Row label="Volume">
                {items.map(p => <td key={p.id} className={styles.cell}>{p.volume_ml}ml</td>)}
              </Row>
              {/* Notes */}
              <Row label="Top Notes">
                {items.map(p => {
                  let notes = null;
                  try { notes = typeof p.fragrance_notes === 'string' ? JSON.parse(p.fragrance_notes) : p.fragrance_notes; } catch {}
                  return <td key={p.id} className={styles.cell}>{notes?.top || '—'}</td>;
                })}
              </Row>
              <Row label="Heart Notes">
                {items.map(p => {
                  let notes = null;
                  try { notes = typeof p.fragrance_notes === 'string' ? JSON.parse(p.fragrance_notes) : p.fragrance_notes; } catch {}
                  return <td key={p.id} className={styles.cell}>{notes?.middle || '—'}</td>;
                })}
              </Row>
              <Row label="Base Notes">
                {items.map(p => {
                  let notes = null;
                  try { notes = typeof p.fragrance_notes === 'string' ? JSON.parse(p.fragrance_notes) : p.fragrance_notes; } catch {}
                  return <td key={p.id} className={styles.cell}>{notes?.base || '—'}</td>;
                })}
              </Row>
              {/* In Stock */}
              <Row label="Availability">
                {items.map(p => (
                  <td key={p.id} className={styles.cell}>
                    <span className={p.in_stock ? styles.inStock : styles.outOfStock}>
                      {p.in_stock ? '✓ In Stock' : '✗ Out of Stock'}
                    </span>
                  </td>
                ))}
              </Row>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
