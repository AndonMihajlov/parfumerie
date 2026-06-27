import React, { useState, useEffect, useCallback, useRef } from 'react';
import StarRating from './StarRating';
import { fetchReviews, createReview } from '../api';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import styles from './PerfumeDetail.module.css';

const PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='400'%3E%3Crect width='600' height='400' fill='%23f5f0ea'/%3E%3Ctext x='300' y='200' text-anchor='middle' dominant-baseline='middle' font-family='Georgia%2C serif' font-size='15' fill='%23c4aa80'%3ENo image available%3C/text%3E%3C/svg%3E";

function StarSelector({ value, onChange }) {
  const [hover, setHover] = useState(0);
  return (
    <div className={styles.starSelector}>
      {[1,2,3,4,5].map(i => (
        <button
          key={i}
          type="button"
          className={`${styles.starBtn} ${i <= (hover || value) ? styles.starBtnFilled : ''}`}
          onMouseEnter={() => setHover(i)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange(i)}
          aria-label={`${i} star${i > 1 ? 's' : ''}`}
        >★</button>
      ))}
    </div>
  );
}

export default function PerfumeDetail({ perfume, onClose, onEdit, onDelete }) {
  const { isAdmin, isLoggedIn, user } = useAuth();
  const { addToCart }     = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const modalRef = useRef(null);

  useEffect(() => {
    if (modalRef.current) modalRef.current.scrollTop = 0;
  }, [perfume]);

  const [reviews, setReviews]   = useState([]);
  const [loadingRev, setLoadingRev] = useState(true);
  const [form, setForm]         = useState({ reviewer_name: '', rating: 0, comment: '' });
  const [formErr, setFormErr]   = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);

  const loadReviews = useCallback(async () => {
    setLoadingRev(true);
    try {
      const data = await fetchReviews(perfume.id);
      setReviews(data);
    } catch { /* silent */ }
    finally { setLoadingRev(false); }
  }, [perfume.id]);

  useEffect(() => { loadReviews(); }, [loadReviews]);

  const handleSubmitReview = async e => {
    e.preventDefault();
    const errs = {};
    if (!form.reviewer_name.trim()) errs.reviewer_name = 'Name is required';
    if (!form.rating)               errs.rating        = 'Please select a rating';
    if (!form.comment.trim())       errs.comment       = 'Comment is required';
    if (Object.keys(errs).length)   { setFormErr(errs); return; }

    setSubmitting(true);
    try {
      await createReview(perfume.id, form);
      setForm({ reviewer_name: '', rating: 0, comment: '' });
      setFormErr({});
      setSubmitted(true);
      loadReviews();
      setTimeout(() => setSubmitted(false), 3000);
    } catch { /* silent */ }
    finally { setSubmitting(false); }
  };

  const notes = (() => {
    try { return typeof perfume.fragrance_notes === 'string'
      ? JSON.parse(perfume.fragrance_notes) : perfume.fragrance_notes; }
    catch { return null; }
  })();

  const discountPct = perfume.is_on_sale && perfume.original_price
    ? Math.round((perfume.original_price - perfume.price) / perfume.original_price * 100) : 0;

  const displayRating  = parseFloat(perfume.avg_rating ?? perfume.rating ?? 0);
  const reviewCount    = parseInt(perfume.review_count ?? reviews.length ?? 0);

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} ref={modalRef}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">×</button>

        {/* Image */}
        <div className={styles.imgWrap}>
          <img
            src={perfume.image_url || PLACEHOLDER}
            alt={perfume.name}
            className={styles.img}
            onError={e => { e.target.src = PLACEHOLDER; }}
          />
          <div className={styles.badges}>
            <span className={`${styles.badge} ${styles[perfume.category?.toLowerCase()]}`}>{perfume.category}</span>
            {!perfume.in_stock && <span className={styles.outOfStock}>Out of Stock</span>}
            {perfume.is_on_sale && <span className={styles.saleBadge}>SALE −{discountPct}%</span>}
          </div>
        </div>

        <div className={styles.body}>
          <p className={styles.brand}>{perfume.brand}</p>
          <h2 className={styles.name}>{perfume.name}</h2>

          {/* Rating */}
          <div className={styles.ratingRow}>
            <StarRating rating={displayRating} size="md" showNumber={false} />
            <span className={styles.ratingNum}>{displayRating.toFixed(1)}</span>
            <span className={styles.reviewCountLabel}>({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})</span>
          </div>

          {/* Price */}
          <div className={styles.priceRow}>
            <span className={styles.price}>${parseFloat(perfume.price).toFixed(2)}</span>
            {perfume.is_on_sale && perfume.original_price && (
              <span className={styles.originalPrice}>${parseFloat(perfume.original_price).toFixed(2)}</span>
            )}
            {perfume.is_on_sale && discountPct > 0 && (
              <span className={styles.saveBadge}>Save {discountPct}%</span>
            )}
          </div>

          {/* Add to cart / wishlist (non-admin) */}
          {!isAdmin && (
            <div className={styles.ctaRow}>
              <button
                className={`${styles.cartCta} ${!perfume.in_stock ? styles.cartCtaDisabled : ''}`}
                onClick={() => { if (perfume.in_stock) addToCart(perfume); }}
                disabled={!perfume.in_stock}
              >
                {perfume.in_stock ? 'Add to Cart' : 'Out of Stock'}
              </button>
              <button
                className={`${styles.wishlistCta} ${isInWishlist(perfume.id) ? styles.wishlistCtaActive : ''}`}
                onClick={() => toggleWishlist(perfume)}
                aria-label="Toggle wishlist"
              >
                {isInWishlist(perfume.id) ? '♥' : '♡'}
              </button>
            </div>
          )}

          {/* Description */}
          {perfume.description && (
            <div className={styles.descSection}>
              <h4 className={styles.sectionLabel}>About this fragrance</h4>
              <p className={styles.description}>{perfume.description}</p>
            </div>
          )}

          {/* Fragrance Notes */}
          {notes && (
            <div className={styles.notesSection}>
              <h4 className={styles.sectionLabel}>Fragrance Notes</h4>
              <div className={styles.notesGrid}>
                {notes.top    && <NoteRow label="Top"    value={notes.top} />}
                {notes.middle && <NoteRow label="Heart"  value={notes.middle} />}
                {notes.base   && <NoteRow label="Base"   value={notes.base} />}
              </div>
            </div>
          )}

          {/* Meta */}
          <div className={styles.meta}>
            <MetaItem label="Brand"        value={perfume.brand} />
            <MetaItem label="Category"     value={perfume.category} />
            <MetaItem label="Volume"       value={`${perfume.volume_ml}ml`} />
            <MetaItem label="Family"       value={perfume.scent_family || '—'} />
            <MetaItem label="Availability" value={perfume.in_stock ? 'In Stock' : 'Out of Stock'}
              className={perfume.in_stock ? styles.inStock : styles.stockOut} />
          </div>

          {/* Admin actions */}
          {isAdmin && (
            <div className={styles.actions}>
              <button className={styles.deleteBtn} onClick={() => onDelete(perfume)}>Delete</button>
              <button className={styles.editBtn}   onClick={() => onEdit(perfume)}>Edit Perfume</button>
            </div>
          )}

          {/* ---- REVIEWS ---- */}
          <div className={styles.reviewsSection}>
            <h3 className={styles.reviewsTitle}>
              Customer Reviews
              {reviewCount > 0 && <span className={styles.reviewsBadge}>{reviewCount}</span>}
            </h3>

            {loadingRev ? (
              <p className={styles.revLoading}>Loading reviews…</p>
            ) : reviews.length === 0 ? (
              <p className={styles.revEmpty}>No reviews yet. Be the first to share your thoughts!</p>
            ) : (
              <div className={styles.reviewsList}>
                {reviews.map(r => (
                  <div key={r.id} className={styles.reviewItem}>
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewerName}>{r.reviewer_name}</span>
                      <StarRating rating={r.rating} size="sm" showNumber={false} />
                      <span className={styles.reviewRating}>{r.rating}.0</span>
                      <span className={styles.reviewDate}>
                        {new Date(r.created_at).toLocaleDateString('en-US', { month:'short', day:'numeric', year:'numeric' })}
                      </span>
                    </div>
                    <p className={styles.reviewComment}>{r.comment}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Review form */}
            {isLoggedIn ? (
              <form className={styles.reviewForm} onSubmit={handleSubmitReview} noValidate>
                <h4 className={styles.reviewFormTitle}>Write a Review</h4>

                {submitted && <p className={styles.submitSuccess}>Thank you for your review!</p>}

                <div className={styles.formRow}>
                  <label className={styles.formLabel}>Your Name</label>
                  <input
                    className={`${styles.formInput} ${formErr.reviewer_name ? styles.inputErr : ''}`}
                    value={form.reviewer_name || user?.full_name || ''}
                    onChange={e => { setForm(p => ({...p, reviewer_name: e.target.value})); setFormErr(p => ({...p, reviewer_name: ''})); }}
                    placeholder="Jane Doe"
                  />
                  {formErr.reviewer_name && <span className={styles.fieldErr}>{formErr.reviewer_name}</span>}
                </div>

                <div className={styles.formRow}>
                  <label className={styles.formLabel}>Rating</label>
                  <StarSelector value={form.rating} onChange={v => { setForm(p => ({...p, rating: v})); setFormErr(p => ({...p, rating: ''})); }} />
                  {formErr.rating && <span className={styles.fieldErr}>{formErr.rating}</span>}
                </div>

                <div className={styles.formRow}>
                  <label className={styles.formLabel}>Comment</label>
                  <textarea
                    className={`${styles.formTextarea} ${formErr.comment ? styles.inputErr : ''}`}
                    value={form.comment}
                    onChange={e => { setForm(p => ({...p, comment: e.target.value})); setFormErr(p => ({...p, comment: ''})); }}
                    placeholder="Share your thoughts about this fragrance…"
                    rows={3}
                  />
                  {formErr.comment && <span className={styles.fieldErr}>{formErr.comment}</span>}
                </div>

                <button type="submit" className={styles.submitBtn} disabled={submitting}>
                  {submitting ? 'Submitting…' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className={styles.signInPrompt}>
                <p className={styles.signInPromptText}>Sign in to leave a review</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function NoteRow({ label, value }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'0.15rem' }}>
      <span style={{ fontSize:'0.62rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'#bbb' }}>{label}</span>
      <span style={{ fontSize:'0.82rem', color:'#555' }}>{value}</span>
    </div>
  );
}

function MetaItem({ label, value, className }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:'0.2rem' }}>
      <span style={{ fontSize:'0.65rem', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.1em', color:'#bbb' }}>{label}</span>
      <span style={{ fontSize:'0.9rem', color:'#333', fontWeight:500 }} className={className}>{value}</span>
    </div>
  );
}
