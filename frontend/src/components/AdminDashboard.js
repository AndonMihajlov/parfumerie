import React, { useState, useEffect } from 'react';
import { fetchAdminStats } from '../api';
import { useAuth } from '../contexts/AuthContext';
import styles from './AdminDashboard.module.css';

export default function AdminDashboard({ onNavigate }) {
  const { user } = useAuth();
  const [stats,   setStats]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState('');

  useEffect(() => {
    fetchAdminStats()
      .then(setStats)
      .catch(err => setError(err.message || 'Failed to load stats'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className={styles.center}>
        <div className={styles.spinner} />
        <p className={styles.loadingText}>Loading dashboard…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.center}>
        <p className={styles.errText}>{error}</p>
        <button className={styles.backBtn} onClick={() => onNavigate('shop')}>← Back to Shop</button>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.topBar}>
        <div>
          <h1 className={styles.title}>Admin Dashboard</h1>
          <p className={styles.subtitle}>Welcome back, {user?.full_name}</p>
        </div>
        <button className={styles.backBtn} onClick={() => onNavigate('shop')}>
          ← Back to Shop
        </button>
      </div>

      <div className={styles.statsGrid}>
        <StatCard color="gold"   icon="🧴" label="Total Perfumes"  value={stats.totalPerfumes} />
        <StatCard color="blue"   icon="👥" label="Customers"       value={stats.totalCustomers} />
        <StatCard color="yellow" icon="⭐" label="Reviews"         value={stats.totalReviews} />
        <StatCard color="red"    icon="🏷️" label="On Sale"         value={stats.onSale} />
        <StatCard color="orange" icon="📦" label="Out of Stock"    value={stats.outOfStock} />
        <StatCard color="purple" icon="🥇" label="Top Brand"       value={stats.topBrands[0]?.brand || '—'} />
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.tableSection}>
          <h2 className={styles.sectionTitle}>Latest Perfumes</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Brand</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.lastPerfumes.map(p => (
                  <tr key={p.id}>
                    <td className={styles.tdName}>{p.name}</td>
                    <td className={styles.tdBrand}>{p.brand}</td>
                    <td className={styles.tdPrice}>${parseFloat(p.price).toFixed(2)}</td>
                    <td>
                      <span className={p.in_stock ? styles.inStock : styles.outOfStock}>
                        {p.in_stock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.reviewsSection}>
          <h2 className={styles.sectionTitle}>Recent Reviews</h2>
          {stats.recentReviews.length === 0 ? (
            <p className={styles.emptyText}>No reviews yet.</p>
          ) : (
            stats.recentReviews.map(r => (
              <div key={r.id} className={styles.reviewCard}>
                <div className={styles.reviewTop}>
                  <span className={styles.reviewPerfume}>{r.perfume_name}</span>
                  <span className={styles.reviewStars}>{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                </div>
                <p className={styles.reviewerName}>{r.reviewer_name}</p>
                <p className={styles.reviewComment}>{r.comment}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  return (
    <div className={`${styles.statCard} ${styles[`card_${color}`]}`}>
      <span className={styles.statIcon}>{icon}</span>
      <div className={styles.statInfo}>
        <p className={styles.statValue}>{value}</p>
        <p className={styles.statLabel}>{label}</p>
      </div>
    </div>
  );
}
