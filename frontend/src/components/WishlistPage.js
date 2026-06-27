import React from 'react';
import { useWishlist } from '../contexts/WishlistContext';
import { useCart } from '../contexts/CartContext';
import StarRating from './StarRating';
import styles from './WishlistPage.module.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='280'%3E%3Crect width='400' height='280' fill='%23f5f0ea'/%3E%3C/svg%3E";

export default function WishlistPage({ onNavigate, onViewDetail }) {
  const { items, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <div className={styles.emptyIcon}>♡</div>
        <h2 className={styles.emptyTitle}>Your Wishlist is Empty</h2>
        <p className={styles.emptyText}>Save the fragrances you love and they'll appear here.</p>
        <button className={styles.shopBtn} onClick={() => onNavigate('shop')}>
          Explore Fragrances
        </button>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>My Wishlist</h1>
        <p className={styles.heroSub}>{items.length} saved {items.length === 1 ? 'fragrance' : 'fragrances'}</p>
      </div>

      <div className={styles.grid}>
        {items.map(perfume => (
          <div key={perfume.id} className={styles.card} onClick={() => onViewDetail(perfume)}>
            <div className={styles.imgWrap}>
              <img
                src={perfume.image_url || PLACEHOLDER}
                alt={perfume.name}
                className={styles.img}
                onError={(e) => { e.target.onerror = null; e.target.src = PLACEHOLDER; }}
              />
              <button
                className={styles.heartBtn}
                onClick={(e) => { e.stopPropagation(); toggleWishlist(perfume); }}
                aria-label="Remove from wishlist"
              >
                ♥
              </button>
              <span className={`${styles.badge} ${styles[perfume.category?.toLowerCase()]}`}>
                {perfume.category}
              </span>
            </div>
            <div className={styles.body}>
              <p className={styles.brand}>{perfume.brand}</p>
              <h3 className={styles.name}>{perfume.name}</h3>
              <StarRating rating={perfume.rating} />
              <div className={styles.footer}>
                <span className={styles.price}>${parseFloat(perfume.price).toFixed(2)}</span>
                <button
                  className={styles.cartBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (perfume.in_stock) addToCart(perfume);
                  }}
                  disabled={!perfume.in_stock}
                >
                  {perfume.in_stock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
