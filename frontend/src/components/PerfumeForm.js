import React, { useState, useEffect } from 'react';
import styles from './PerfumeForm.module.css';

const EMPTY = { name: '', brand: '', price: '', category: '', description: '', image_url: '', in_stock: true };
const CATEGORIES = ['Men', 'Women', 'Unisex'];

function isValidUrl(str) {
  if (!str) return true;
  try {
    const u = new URL(str);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function PerfumeForm({ initial, onSubmit, onCancel }) {
  const [form, setForm]           = useState(EMPTY);
  const [errors, setErrors]       = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initial) {
      setForm({
        name:        initial.name        || '',
        brand:       initial.brand       || '',
        price:       initial.price       || '',
        category:    initial.category    || '',
        description: initial.description || '',
        image_url:   initial.image_url   || '',
        in_stock:    initial.in_stock !== undefined ? Boolean(initial.in_stock) : true,
      });
    } else {
      setForm(EMPTY);
    }
    setErrors({});
  }, [initial]);

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name     = 'Name is required.';
    if (!form.brand.trim())   errs.brand    = 'Brand is required.';
    if (!form.category)       errs.category = 'Please select a category.';
    if (!form.price) {
      errs.price = 'Price is required.';
    } else if (isNaN(parseFloat(form.price)) || parseFloat(form.price) <= 0) {
      errs.price = 'Price must be a positive number.';
    }
    if (form.image_url && !isValidUrl(form.image_url)) {
      errs.image_url = 'Must be a valid URL starting with http:// or https://';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        name:     form.name.trim(),
        brand:    form.brand.trim(),
        price:    parseFloat(form.price),
        in_stock: Boolean(form.in_stock),
      });
    } catch (err) {
      setErrors({ _global: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onCancel} aria-label="Close">×</button>
        <h2 className={styles.title}>{initial ? 'Edit Perfume' : 'Add New Perfume'}</h2>

        {errors._global && <p className={styles.globalError}>{errors._global}</p>}

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.row}>
            <label className={styles.label}>Name *</label>
            <input
              className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
              value={form.name}
              onChange={set('name')}
              placeholder="e.g. Sauvage"
            />
            {errors.name && <span className={styles.fieldError}>{errors.name}</span>}
          </div>

          <div className={styles.row}>
            <label className={styles.label}>Brand *</label>
            <input
              className={`${styles.input} ${errors.brand ? styles.inputError : ''}`}
              value={form.brand}
              onChange={set('brand')}
              placeholder="e.g. Dior"
            />
            {errors.brand && <span className={styles.fieldError}>{errors.brand}</span>}
          </div>

          <div className={styles.twoCol}>
            <div className={styles.row}>
              <label className={styles.label}>Price (USD) *</label>
              <input
                className={`${styles.input} ${errors.price ? styles.inputError : ''}`}
                type="number"
                min="0.01"
                step="0.01"
                value={form.price}
                onChange={set('price')}
                placeholder="0.00"
              />
              {errors.price && <span className={styles.fieldError}>{errors.price}</span>}
            </div>
            <div className={styles.row}>
              <label className={styles.label}>Category *</label>
              <select
                className={`${styles.input} ${errors.category ? styles.inputError : ''}`}
                value={form.category}
                onChange={set('category')}
              >
                <option value="">Select…</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <span className={styles.fieldError}>{errors.category}</span>}
            </div>
          </div>

          <div className={styles.row}>
            <label className={styles.label}>Description</label>
            <textarea
              className={styles.textarea}
              rows={3}
              value={form.description}
              onChange={set('description')}
              placeholder="Fragrance notes and character…"
            />
          </div>

          <div className={styles.row}>
            <label className={styles.label}>Image URL</label>
            <input
              className={`${styles.input} ${errors.image_url ? styles.inputError : ''}`}
              value={form.image_url}
              onChange={set('image_url')}
              placeholder="https://…"
            />
            {errors.image_url && <span className={styles.fieldError}>{errors.image_url}</span>}
          </div>

          <label className={styles.toggleRow}>
            <div className={`${styles.toggle} ${form.in_stock ? styles.toggleOn : ''}`}>
              <input
                type="checkbox"
                style={{ display: 'none' }}
                checked={form.in_stock}
                onChange={set('in_stock')}
              />
              <span className={styles.toggleThumb} />
            </div>
            <span className={styles.toggleLabel}>
              {form.in_stock ? 'In Stock' : 'Out of Stock'}
            </span>
          </label>

          <div className={styles.actions}>
            <button type="button" className={styles.cancel} onClick={onCancel} disabled={submitting}>
              Cancel
            </button>
            <button type="submit" className={styles.submit} disabled={submitting}>
              {submitting ? 'Saving…' : (initial ? 'Save Changes' : 'Add Perfume')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
