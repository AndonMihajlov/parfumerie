import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Header          from './components/Header';
import AdminPanel      from './components/AdminPanel';
import FilterBar       from './components/FilterBar';
import CartSidebar     from './components/CartSidebar';
import CheckoutPage    from './components/CheckoutPage';
import WishlistPage    from './components/WishlistPage';
import PerfumeCard     from './components/PerfumeCard';
import PerfumeForm     from './components/PerfumeForm';
import PerfumeDetail   from './components/PerfumeDetail';
import ConfirmDialog   from './components/ConfirmDialog';
import Notification    from './components/Notification';
import LoadingSpinner  from './components/LoadingSpinner';
import BackToTop       from './components/BackToTop';
import RecentlyViewed  from './components/RecentlyViewed';
import CompareBar      from './components/CompareBar';
import CompareModal    from './components/CompareModal';
import Newsletter      from './components/Newsletter';
import AuthPage        from './components/AuthPage';
import AdminDashboard  from './components/AdminDashboard';
import { useAuth }     from './contexts/AuthContext';
import { useCart }     from './contexts/CartContext';
import { useWishlist } from './contexts/WishlistContext';
import { fetchPerfumes, createPerfume, updatePerfume, deletePerfume } from './api';
import styles from './App.module.css';

const MAX_RECENTLY_VIEWED = 6;
const LS_RECENT = 'parfumerie_recently_viewed';

function loadRecent() {
  try { return JSON.parse(localStorage.getItem(LS_RECENT)) || []; } catch { return []; }
}

export default function App() {
  const { isAdmin, isLoggedIn } = useAuth();
  const { addToCart }           = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [view,     setView]     = useState('shop');
  const [cartOpen, setCartOpen] = useState(false);

  const [perfumes, setPerfumes] = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');

  const [showForm,      setShowForm]      = useState(false);
  const [editing,       setEditing]       = useState(null);
  const [toDelete,      setToDelete]      = useState(null);
  const [detailPerfume, setDetailPerfume] = useState(null);
  const [notifications, setNotifications] = useState([]);

  // Filters
  const [search,     setSearch]     = useState('');
  const [category,   setCategory]   = useState('All');
  const [brand,      setBrand]      = useState('All');
  const [family,     setFamily]     = useState('All');
  const [sortBy,     setSortBy]     = useState('newest');
  const [minPrice,   setMinPrice]   = useState('');
  const [maxPrice,   setMaxPrice]   = useState('');
  const [onlyOnSale, setOnlyOnSale] = useState(false);

  // Recently viewed
  const [recentlyViewed, setRecentlyViewed] = useState(loadRecent);

  // Compare
  const [compareItems, setCompareItems] = useState([]);
  const [showCompare,  setShowCompare]  = useState(false);

  const notify = useCallback((message, type = 'success') => {
    setNotifications(prev => [...prev, { id: Date.now() + Math.random(), message, type }]);
  }, []);

  const dismissNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchPerfumes();
      setPerfumes(data);
    } catch {
      setError('Could not load perfumes. Make sure the backend is running on port 5001.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    localStorage.setItem(LS_RECENT, JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  const trackView = useCallback((perfume) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== perfume.id);
      return [perfume, ...filtered].slice(0, MAX_RECENTLY_VIEWED);
    });
  }, []);

  const openDetail = useCallback((perfume) => {
    setDetailPerfume(perfume);
    trackView(perfume);
  }, [trackView]);

  // Guarded navigation: some views require login
  const navigate = useCallback((target) => {
    if (!isLoggedIn && (target === 'wishlist' || target === 'checkout')) {
      notify('Please sign in to continue', 'error');
      setView('login');
      return;
    }
    setView(target);
  }, [isLoggedIn, notify]);

  const handleAdd = async (data) => {
    await createPerfume(data);
    setShowForm(false);
    notify('Perfume added successfully!');
    load();
  };

  const handleEdit = async (data) => {
    await updatePerfume(editing.id, data);
    setEditing(null);
    notify('Perfume updated successfully!');
    load();
  };

  const handleDelete = async () => {
    const name = toDelete.name;
    await deletePerfume(toDelete.id);
    setToDelete(null);
    setDetailPerfume(null);
    notify(`"${name}" was deleted.`);
    load();
  };

  const openEdit   = (p) => { setDetailPerfume(null); setEditing(p); };
  const openDelete = (p) => setToDelete(p);

  const clearAll = () => {
    setSearch(''); setCategory('All'); setBrand('All');
    setFamily('All'); setMinPrice(''); setMaxPrice(''); setOnlyOnSale(false);
  };

  // Compare
  const toggleCompare = useCallback((perfume) => {
    setCompareItems(prev => {
      const exists = prev.find(p => p.id === perfume.id);
      if (exists) return prev.filter(p => p.id !== perfume.id);
      if (prev.length >= 3) { notify('You can compare up to 3 perfumes', 'error'); return prev; }
      return [...prev, perfume];
    });
  }, [notify]);

  // After login/register — navigate based on role
  const handleAuthSuccess = useCallback((user) => {
    notify(`Welcome, ${user.full_name.split(' ')[0]}!`);
    setView(user.role === 'admin' ? 'admin' : 'shop');
  }, [notify]);

  const visible = useMemo(() => {
    let list = perfumes.filter(p => {
      const matchCat    = category === 'All' || p.category === category;
      const matchBrand  = brand === 'All'    || p.brand === brand;
      const matchFamily = family === 'All'   || p.scent_family === family;
      const matchSale   = !onlyOnSale        || p.is_on_sale;
      const q           = search.toLowerCase();
      const matchSearch = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
      const min = parseFloat(minPrice), max = parseFloat(maxPrice);
      const matchMin = isNaN(min) || parseFloat(p.price) >= min;
      const matchMax = isNaN(max) || parseFloat(p.price) <= max;
      return matchCat && matchBrand && matchFamily && matchSale && matchSearch && matchMin && matchMax;
    });
    if (sortBy === 'price_asc')   list = [...list].sort((a,b) => parseFloat(a.price) - parseFloat(b.price));
    if (sortBy === 'price_desc')  list = [...list].sort((a,b) => parseFloat(b.price) - parseFloat(a.price));
    if (sortBy === 'name_az')     list = [...list].sort((a,b) => a.name.localeCompare(b.name));
    if (sortBy === 'rating_desc') list = [...list].sort((a,b) => (parseFloat(b.avg_rating||b.rating||0)) - (parseFloat(a.avg_rating||a.rating||0)));
    return list;
  }, [perfumes, category, brand, family, onlyOnSale, search, sortBy, minPrice, maxPrice]);

  // ── Special full-page views ────────────────────────────────────────────────
  if (view === 'login') {
    return (
      <>
        <Notification notifications={notifications} onDismiss={dismissNotification} />
        <AuthPage onNavigate={setView} onSuccess={handleAuthSuccess} />
      </>
    );
  }

  if (view === 'checkout') {
    return (
      <>
        <Notification notifications={notifications} onDismiss={dismissNotification} />
        <CheckoutPage onNavigate={navigate} />
      </>
    );
  }

  if (view === 'admin') {
    if (!isAdmin) { setView('shop'); return null; }
    return (
      <>
        <Notification notifications={notifications} onDismiss={dismissNotification} />
        <Header view={view} onNavigate={navigate} onToggleCart={() => setCartOpen(o => !o)} />
        <main className={styles.main}>
          <AdminDashboard onNavigate={navigate} />
        </main>
      </>
    );
  }

  // ── Main layout ────────────────────────────────────────────────────────────
  return (
    <div className={styles.app}>
      <Notification notifications={notifications} onDismiss={dismissNotification} />

      <Header
        view={view}
        onNavigate={navigate}
        onToggleCart={() => setCartOpen(o => !o)}
      />

      <main className={styles.main}>
        {view === 'shop' && (
          <>
            {isAdmin && <AdminPanel perfumes={perfumes} onAdd={() => setShowForm(true)} />}

            <FilterBar
              perfumes={perfumes}
              search={search}         onSearch={setSearch}
              category={category}     onCategory={setCategory}
              brand={brand}           onBrand={setBrand}
              family={family}         onFamily={setFamily}
              sortBy={sortBy}         onSort={setSortBy}
              minPrice={minPrice}     onMinPrice={setMinPrice}
              maxPrice={maxPrice}     onMaxPrice={setMaxPrice}
              onlyOnSale={onlyOnSale} onToggleSale={setOnlyOnSale}
              onClearAll={clearAll}
              resultCount={visible.length}
            />

            {loading && <LoadingSpinner />}
            {!loading && error && <p className={styles.statusError}>{error}</p>}
            {!loading && !error && visible.length === 0 && (
              <p className={styles.status}>No perfumes match your filters.</p>
            )}
            {!loading && !error && (
              <div className={styles.grid}>
                {visible.map(p => (
                  <PerfumeCard
                    key={p.id}
                    perfume={p}
                    onClick={openDetail}
                    onEdit={openEdit}
                    onDelete={openDelete}
                    isAdmin={isAdmin}
                    isInWishlist={isInWishlist(p.id)}
                    onToggleWishlist={() => {
                      if (!isLoggedIn) { notify('Please sign in to save items', 'error'); return; }
                      toggleWishlist(p);
                    }}
                    onAddToCart={() => {
                      if (!isLoggedIn) { notify('Please sign in to add items to your cart', 'error'); return; }
                      addToCart(p);
                      notify(`${p.name} added to cart`);
                    }}
                    isCompared={!!compareItems.find(c => c.id === p.id)}
                    onToggleCompare={toggleCompare}
                  />
                ))}
              </div>
            )}

            <RecentlyViewed items={recentlyViewed} onView={openDetail} />

            <Newsletter />
          </>
        )}

        {view === 'wishlist' && (
          <WishlistPage onNavigate={navigate} onViewDetail={openDetail} />
        )}
      </main>

      {cartOpen && (
        <CartSidebar
          onClose={() => setCartOpen(false)}
          onCheckout={() => {
            setCartOpen(false);
            if (!isLoggedIn) { notify('Please sign in to checkout', 'error'); setView('login'); return; }
            setView('checkout');
          }}
        />
      )}

      <CompareBar
        items={compareItems}
        onRemove={id => setCompareItems(prev => prev.filter(p => p.id !== id))}
        onCompare={() => setShowCompare(true)}
        onClear={() => setCompareItems([])}
      />

      {showCompare && (
        <CompareModal items={compareItems} onClose={() => setShowCompare(false)} />
      )}

      {(showForm || editing) && (
        <PerfumeForm
          initial={editing}
          onSubmit={editing ? handleEdit : handleAdd}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}

      {detailPerfume && (
        <PerfumeDetail
          perfume={detailPerfume}
          onClose={() => setDetailPerfume(null)}
          onEdit={openEdit}
          onDelete={openDelete}
        />
      )}

      {toDelete && (
        <ConfirmDialog
          message={`Delete "${toDelete.name}" by ${toDelete.brand}? This cannot be undone.`}
          onConfirm={handleDelete}
          onCancel={() => setToDelete(null)}
        />
      )}

      <BackToTop />
    </div>
  );
}
