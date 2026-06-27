import React, { useMemo } from 'react';
import styles from './FilterBar.module.css';

const CATEGORIES = ['All', 'Men', 'Women', 'Unisex'];
const FAMILIES = ['All', 'Floral', 'Woody', 'Fresh', 'Oriental', 'Citrus'];
const SORTS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'name_az', label: 'Name: A → Z' },
  { value: 'rating_desc', label: 'Top Rated' },
];

export default function FilterBar({
  perfumes, search, onSearch,
  category, onCategory,
  brand, onBrand,
  family, onFamily,
  sortBy, onSort,
  minPrice, onMinPrice,
  maxPrice, onMaxPrice,
  onlyOnSale, onToggleSale,
  onClearAll,
  resultCount,
}) {
  const brands = useMemo(() => {
    const set = new Set(perfumes.map(p => p.brand));
    return ['All', ...Array.from(set).sort()];
  }, [perfumes]);

  const activeFilters = useMemo(() => {
    const chips = [];
    if (category !== 'All') chips.push({ label: category,          clear: () => onCategory('All') });
    if (brand !== 'All')    chips.push({ label: brand,              clear: () => onBrand('All') });
    if (family !== 'All')   chips.push({ label: family,             clear: () => onFamily('All') });
    if (minPrice)           chips.push({ label: `Min $${minPrice}`, clear: () => onMinPrice('') });
    if (maxPrice)           chips.push({ label: `Max $${maxPrice}`, clear: () => onMaxPrice('') });
    if (onlyOnSale)         chips.push({ label: 'On Sale',          clear: () => onToggleSale(false) });
    return chips;
  }, [category, brand, family, minPrice, maxPrice, onlyOnSale,
      onCategory, onBrand, onFamily, onMinPrice, onMaxPrice, onToggleSale]);

  return (
    <div className={styles.wrap}>
      {/* Search + Sort row */}
      <div className={styles.topRow}>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>⌕</span>
          <input
            className={styles.search}
            placeholder="Search by name or brand…"
            value={search}
            onChange={e => onSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearSearch} onClick={() => onSearch('')} aria-label="Clear search">×</button>
          )}
        </div>

        <select className={styles.select} value={sortBy} onChange={e => onSort(e.target.value)}>
          {SORTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {/* Filter row */}
      <div className={styles.filterRow}>
        <div className={styles.catPills}>
          {CATEGORIES.map(c => (
            <button
              key={c}
              className={`${styles.pill} ${category === c ? styles.pillActive : ''}`}
              onClick={() => onCategory(c)}
            >
              {c}
            </button>
          ))}
          <button
            className={`${styles.pill} ${styles.salePill} ${onlyOnSale ? styles.salePillActive : ''}`}
            onClick={() => onToggleSale(!onlyOnSale)}
          >
            Sale
          </button>
        </div>

        <div className={styles.dropdowns}>
          <select className={styles.select} value={brand} onChange={e => onBrand(e.target.value)}>
            {brands.map(b => <option key={b} value={b}>{b === 'All' ? 'All Brands' : b}</option>)}
          </select>

          <select className={styles.select} value={family} onChange={e => onFamily(e.target.value)}>
            {FAMILIES.map(f => <option key={f} value={f}>{f === 'All' ? 'All Families' : f}</option>)}
          </select>

          <div className={styles.priceRange}>
            <input
              className={styles.priceInput}
              type="number"
              placeholder="Min $"
              min="0"
              value={minPrice}
              onChange={e => onMinPrice(e.target.value)}
            />
            <span className={styles.priceDash}>—</span>
            <input
              className={styles.priceInput}
              type="number"
              placeholder="Max $"
              min="0"
              value={maxPrice}
              onChange={e => onMaxPrice(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Active filter chips */}
      {(activeFilters.length > 0 || search) && (
        <div className={styles.chipsRow}>
          <span className={styles.resultCount}>
            {resultCount} {resultCount === 1 ? 'perfume' : 'perfumes'} found
          </span>
          {activeFilters.map((chip, i) => (
            <button key={i} className={styles.chip} onClick={chip.clear}>
              {chip.label} ×
            </button>
          ))}
          <button className={styles.clearAll} onClick={onClearAll}>Clear all filters</button>
        </div>
      )}

      {!activeFilters.length && !search && (
        <p className={styles.resultCount}>{resultCount} {resultCount === 1 ? 'perfume' : 'perfumes'}</p>
      )}
    </div>
  );
}
