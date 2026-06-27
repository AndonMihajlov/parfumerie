import React, { useState, useEffect, useRef } from 'react';
import { useCart }     from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useAuth }     from '../contexts/AuthContext';
import styles from './Header.module.css';

export default function Header({ view, onNavigate, onToggleCart }) {
  const { cartCount }                    = useCart();
  const { items: wishlistItems }         = useWishlist();
  const { user, isAdmin, isLoggedIn, logout } = useAuth();
  const [scrolled,     setScrolled]      = useState(false);
  const [menuOpen,     setMenuOpen]      = useState(false);
  const [userMenuOpen, setUserMenuOpen]  = useState(false);
  const userMenuRef = useRef(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    const fn = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target))
        setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    onNavigate('shop');
  };

  return (
    <>
      {isAdmin && (
        <div className={styles.adminBanner}>
          ADMIN MODE ACTIVE
          <button className={styles.exitAdmin} onClick={handleLogout}>Exit Admin</button>
        </div>
      )}

      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.inner}>
          <button className={styles.logo} onClick={() => onNavigate('shop')}>
            <span className={styles.logoText}>Parfumerie</span>
            <span className={styles.logoSub}>LUXURY FRAGRANCES</span>
          </button>

          <nav className={styles.nav}>
            <button
              className={`${styles.navLink} ${view === 'shop' ? styles.navActive : ''}`}
              onClick={() => onNavigate('shop')}
            >
              Shop
            </button>
            <button
              className={`${styles.navLink} ${view === 'wishlist' ? styles.navActive : ''}`}
              onClick={() => onNavigate('wishlist')}
            >
              Wishlist
              {wishlistItems.length > 0 && (
                <span className={styles.navBadge}>{wishlistItems.length}</span>
              )}
            </button>
            {isAdmin && (
              <button
                className={`${styles.navLink} ${view === 'admin' ? styles.navActive : ''}`}
                onClick={() => onNavigate('admin')}
              >
                Dashboard
              </button>
            )}
          </nav>

          <div className={styles.actions}>
            <button
              className={`${styles.iconBtn} ${view === 'wishlist' ? styles.iconActive : ''}`}
              onClick={() => onNavigate('wishlist')}
              aria-label="Wishlist"
              title="Wishlist"
            >
              <HeartIcon />
              {wishlistItems.length > 0 && (
                <span className={styles.badge}>{wishlistItems.length}</span>
              )}
            </button>

            <button
              className={styles.iconBtn}
              onClick={onToggleCart}
              aria-label="Cart"
              title="Shopping cart"
            >
              <BagIcon />
              {cartCount > 0 && (
                <span className={`${styles.badge} ${styles.cartBadge}`}>{cartCount}</span>
              )}
            </button>

            {isLoggedIn ? (
              <div className={styles.userMenu} ref={userMenuRef}>
                <button
                  className={`${styles.userBtn} ${isAdmin ? styles.userBtnAdmin : ''}`}
                  onClick={() => setUserMenuOpen(o => !o)}
                >
                  {isAdmin && <span className={styles.adminBadgeBtn}>ADMIN</span>}
                  <UserIcon />
                  <span className={styles.userName}>{user.full_name.split(' ')[0]}</span>
                  <ChevronIcon />
                </button>

                {userMenuOpen && (
                  <div className={styles.userDropdown}>
                    <div className={styles.dropdownHeader}>
                      <p className={styles.dropdownName}>{user.full_name}</p>
                      <p className={styles.dropdownEmail}>{user.email}</p>
                    </div>
                    {isAdmin && (
                      <button
                        className={styles.dropdownItem}
                        onClick={() => { onNavigate('admin'); setUserMenuOpen(false); }}
                      >
                        Dashboard
                      </button>
                    )}
                    <button
                      className={styles.dropdownItem}
                      onClick={() => { onNavigate('wishlist'); setUserMenuOpen(false); }}
                    >
                      Wishlist
                    </button>
                    <div className={styles.dropdownDivider} />
                    <button
                      className={`${styles.dropdownItem} ${styles.dropdownSignOut}`}
                      onClick={handleLogout}
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className={styles.signInBtn} onClick={() => onNavigate('login')}>
                Sign In
              </button>
            )}

            <button className={styles.menuBtn} onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
              ☰
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className={styles.mobileMenu}>
            <button onClick={() => { onNavigate('shop'); setMenuOpen(false); }}>Shop</button>
            <button onClick={() => { onNavigate('wishlist'); setMenuOpen(false); }}>
              Wishlist {wishlistItems.length > 0 && `(${wishlistItems.length})`}
            </button>
            <button onClick={() => { onToggleCart(); setMenuOpen(false); }}>
              Cart {cartCount > 0 && `(${cartCount})`}
            </button>
            {isAdmin && (
              <button onClick={() => { onNavigate('admin'); setMenuOpen(false); }}>Dashboard</button>
            )}
            {isLoggedIn ? (
              <button onClick={handleLogout}>Sign Out ({user.full_name.split(' ')[0]})</button>
            ) : (
              <button onClick={() => { onNavigate('login'); setMenuOpen(false); }}>Sign In</button>
            )}
          </div>
        )}
      </header>
    </>
  );
}

function HeartIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
