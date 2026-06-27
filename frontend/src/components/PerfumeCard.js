import React from 'react';
import StarRating from './StarRating';
import styles from './PerfumeCard.module.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23f5f0ea'/%3E%3Ctext x='300' y='200' text-anchor='middle' dominant-baseline='middle' font-family='Georgia%2C serif' font-size='15' fill='%23c4aa80'%3ENo image available%3C/text%3E%3C/svg%3E";

export default function PerfumeCard({
  perfume, onClick, onEdit, onDelete,
  isAdmin, isInWishlist, onToggleWishlist, onAddToCart,
  isCompared, onToggleCompare,
}) {
  const discountPct = perfume.is_on_sale && perfume.original_price
    ? Math.round((perfume.original_price - perfume.price) / perfume.original_price * 100)
    : 0;

  const displayRating = parseFloat(perfume.avg_rating ?? perfume.rating ?? 0);
  const reviewCount   = parseInt(perfume.review_count ?? 0);

  return (
    <div className={styles.card} onClick={() => onClick(perfume)}>
      <div className={styles.imgWrap}>
        <img
          src={perfume.image_url || PLACEHOLDER}
          alt={perfume.name}
          className={styles.img}
          onError={e => { e.target.onerror = null; e.target.src = PLACEHOLDER; }}
        />

        {/* Top-left: sale badge */}
        {perfume.is_on_sale && (
          <div className={styles.saleBadge}>
            <span className={styles.saleTag}>SALE</span>
            {discountPct > 0 && <span className={styles.discountPct}>−{discountPct}%</span>}
          </div>
        )}

        {/* Top-right: category + out of stock */}
        <div className={styles.badges}>
          <span className={`${styles.badge} ${styles[perfume.category?.toLowerCase()]}`}>
            {perfume.category}
          </span>
          {!perfume.in_stock && <span className={styles.outOfStock}>Out of Stock</span>}
        </div>

        {/* Wishlist heart */}
        <button
          className={`${styles.heartBtn} ${isInWishlist ? styles.heartActive : ''}`}
          onClick={e => { e.stopPropagation(); onToggleWishlist?.(); }}
          aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isInWishlist ? '♥' : '♡'}
        </button>

        <div className={styles.viewHint}>View details</div>
      </div>

      <div className={styles.body}>
        <p className={styles.brand}>{perfume.brand}</p>
        <h3 className={styles.name}>{perfume.name}</h3>

        {/* Star rating row */}
        <div className={styles.ratingRow}>
          <StarRating rating={displayRating} size="sm" showNumber={false} />
          <span className={styles.ratingNum}>{displayRating.toFixed(1)}</span>
          {reviewCount > 0 && <span className={styles.reviewCount}>({reviewCount})</span>}
        </div>

        {perfume.description && <p className={styles.desc}>{perfume.description}</p>}

        <div className={styles.footer}>
          <div className={styles.priceBlock}>
            <span className={styles.price}>${parseFloat(perfume.price).toFixed(2)}</span>
            {perfume.is_on_sale && perfume.original_price && (
              <span className={styles.originalPrice}>${parseFloat(perfume.original_price).toFixed(2)}</span>
            )}
          </div>

          <div className={styles.actions}>
            {isAdmin ? (
              <>
                <button className={styles.editBtn}   onClick={e => { e.stopPropagation(); onEdit(perfume); }}>Edit</button>
                <button className={styles.deleteBtn} onClick={e => { e.stopPropagation(); onDelete(perfume); }}>Delete</button>
              </>
            ) : (
              <button
                className={`${styles.cartBtn} ${!perfume.in_stock ? styles.cartBtnDisabled : ''}`}
                onClick={e => { e.stopPropagation(); if (perfume.in_stock) onAddToCart?.(); }}
                disabled={!perfume.in_stock}
              >
                {perfume.in_stock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            )}
          </div>
        </div>

        {/* Compare checkbox */}
        <button
          className={`${styles.compareBtn} ${isCompared ? styles.compareBtnActive : ''}`}
          onClick={e => { e.stopPropagation(); onToggleCompare?.(perfume); }}
        >
          {isCompared ? '✓ Comparing' : '+ Compare'}
        </button>
      </div>
    </div>
  );
}
