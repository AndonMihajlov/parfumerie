import React from 'react';
import { useCart } from '../contexts/CartContext';
import styles from './CartSidebar.module.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect width='80' height='80' fill='%23f5f0ea'/%3E%3C/svg%3E";

export default function CartSidebar({ onClose, onCheckout }) {
  const { items, removeFromCart, setQty, cartTotal } = useCart();

  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <aside className={styles.sidebar}>
        <div className={styles.header}>
          <h2 className={styles.title}>Your Cart</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close cart">×</button>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🛍</div>
            <p className={styles.emptyText}>Your cart is empty</p>
            <button className={styles.shopBtn} onClick={onClose}>Continue Shopping</button>
          </div>
        ) : (
          <>
            <div className={styles.items}>
              {items.map(item => (
                <div key={`${item.id}-${item.volume}`} className={styles.item}>
                  <img
                    src={item.image_url || PLACEHOLDER}
                    alt={item.name}
                    className={styles.img}
                    onError={(e) => { e.target.src = PLACEHOLDER; }}
                  />
                  <div className={styles.info}>
                    <p className={styles.brand}>{item.brand}</p>
                    <p className={styles.name}>{item.name}</p>
                    <p className={styles.volume}>{item.volume}ml</p>
                    <div className={styles.qtyRow}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => setQty(item.id, item.volume, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                      >−</button>
                      <span className={styles.qty}>{item.quantity}</span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => setQty(item.id, item.volume, item.quantity + 1)}
                      >+</button>
                    </div>
                  </div>
                  <div className={styles.right}>
                    <button
                      className={styles.removeBtn}
                      onClick={() => removeFromCart(item.id, item.volume)}
                      aria-label="Remove"
                    >×</button>
                    <p className={styles.subtotal}>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.footer}>
              <div className={styles.totalRow}>
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className={styles.totalRow}>
                <span>Shipping</span>
                <span className={styles.freeShip}>{cartTotal >= 100 ? 'FREE' : '$9.99'}</span>
              </div>
              <div className={`${styles.totalRow} ${styles.grandTotal}`}>
                <span>Total</span>
                <span>${(cartTotal + (cartTotal >= 100 ? 0 : 9.99)).toFixed(2)}</span>
              </div>
              {cartTotal >= 100 && (
                <p className={styles.freeShipMsg}>You qualify for free shipping!</p>
              )}
              <button className={styles.checkoutBtn} onClick={onCheckout}>
                Proceed to Checkout →
              </button>
              <button className={styles.continueBtn} onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
