import React, { useState, useMemo } from 'react';
import { useCart } from '../contexts/CartContext';
import styles from './CheckoutPage.module.css';

const STEPS = ['Cart Review', 'Shipping', 'Payment'];
const COLORS = ['#f0b429','#9b7f5a','#e74c3c','#3498db','#2ecc71','#9b59b6','#e67e22','#1abc9c'];

function Confetti() {
  const pieces = useMemo(() =>
    Array.from({ length: 28 }, (_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 2.5,
      color: COLORS[i % COLORS.length],
      size: Math.random() * 8 + 6,
      rotate: Math.random() * 360,
    })), []
  );
  return (
    <div className={styles.confettiWrap} aria-hidden>
      {pieces.map((p, i) => (
        <div
          key={i}
          className={styles.confettiPiece}
          style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, background: p.color, width: p.size, height: p.size, transform: `rotate(${p.rotate}deg)` }}
        />
      ))}
    </div>
  );
}

function OrderSummary({ items, cartTotal }) {
  const shipping = cartTotal >= 100 ? 0 : 9.99;
  return (
    <div className={styles.summary}>
      <h3 className={styles.summaryTitle}>Order Summary</h3>
      <div className={styles.summaryItems}>
        {items.map(item => (
          <div key={`${item.id}-${item.volume}`} className={styles.summaryItem}>
            <span className={styles.summaryName}>{item.name} <span className={styles.summaryVol}>({item.volume}ml) × {item.quantity}</span></span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>
      <div className={styles.summaryTotals}>
        <div className={styles.sumRow}><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
        <div className={styles.sumRow}><span>Shipping</span><span style={{ color: shipping === 0 ? '#27ae60' : undefined }}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
        <div className={`${styles.sumRow} ${styles.sumTotal}`}><span>Total</span><span>${(cartTotal + shipping).toFixed(2)}</span></div>
      </div>
    </div>
  );
}

export default function CheckoutPage({ onNavigate }) {
  const { items, cartTotal, clearCart, setQty, removeFromCart } = useCart();
  const [step, setStep] = useState(0);
  const [success, setSuccess] = useState(false);
  const [orderNumber] = useState(() => Math.floor(100000 + Math.random() * 900000));

  const [shipping, setShipping] = useState({ fullName: '', email: '', address: '', city: '', zip: '', phone: '' });
  const [payment, setPayment] = useState({ card: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState({});

  const setSField = f => e => { setShipping(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: '' })); };
  const setPField = f => e => { setPayment(p => ({ ...p, [f]: e.target.value })); setErrors(p => ({ ...p, [f]: '' })); };

  const validateShipping = () => {
    const errs = {};
    if (!shipping.fullName.trim()) errs.fullName = 'Required';
    if (!shipping.email.trim() || !shipping.email.includes('@')) errs.email = 'Valid email required';
    if (!shipping.address.trim()) errs.address = 'Required';
    if (!shipping.city.trim()) errs.city = 'Required';
    if (!shipping.zip.trim()) errs.zip = 'Required';
    if (!shipping.phone.trim()) errs.phone = 'Required';
    return errs;
  };

  const validatePayment = () => {
    const errs = {};
    if (payment.card.replace(/\s/g, '').length < 16) errs.card = 'Enter a valid 16-digit card number';
    if (!payment.expiry.match(/^\d{2}\/\d{2}$/)) errs.expiry = 'Format: MM/YY';
    if (payment.cvv.length < 3) errs.cvv = 'Enter 3-digit CVV';
    return errs;
  };

  const formatCard = v => v.replace(/\D/g, '').slice(0,16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = v => { const d = v.replace(/\D/g,'').slice(0,4); return d.length > 2 ? `${d.slice(0,2)}/${d.slice(2)}` : d; };

  const handleNext = () => {
    if (step === 1) {
      const errs = validateShipping();
      if (Object.keys(errs).length) { setErrors(errs); return; }
    }
    if (step === 2) {
      const errs = validatePayment();
      if (Object.keys(errs).length) { setErrors(errs); return; }
      clearCart();
      setSuccess(true);
      return;
    }
    setStep(s => s + 1);
  };

  if (success) {
    return (
      <div className={styles.successWrap}>
        <Confetti />
        <div className={styles.successBox}>
          <div className={styles.checkCircle}>✓</div>
          <h2 className={styles.successTitle}>Order Confirmed!</h2>
          <p className={styles.orderNum}>Order #{orderNumber}</p>
          <p className={styles.successMsg}>Thank you for your order. We'll send tracking information to <strong>{shipping.email || 'your email'}</strong> shortly.</p>
          <button className={styles.continueBtn} onClick={() => onNavigate('shop')}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <div className={styles.main}>
          {/* Progress bar */}
          <div className={styles.progress}>
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <div className={`${styles.step} ${i <= step ? styles.stepDone : ''}`}>
                  <div className={styles.stepNum}>{i < step ? '✓' : i + 1}</div>
                  <span className={styles.stepLabel}>{s}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`${styles.connector} ${i < step ? styles.connectorDone : ''}`} />}
              </React.Fragment>
            ))}
          </div>

          {/* Step 1: Cart Review */}
          {step === 0 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Review Your Cart</h2>
              {items.length === 0 ? (
                <div className={styles.emptyCart}>
                  <p>Your cart is empty.</p>
                  <button className={styles.backBtn} onClick={() => onNavigate('shop')}>Go Shopping</button>
                </div>
              ) : (
                <div className={styles.cartItems}>
                  {items.map(item => (
                    <div key={`${item.id}-${item.volume}`} className={styles.cartItem}>
                      <div className={styles.cartItemInfo}>
                        <p className={styles.cartItemName}>{item.name}</p>
                        <p className={styles.cartItemMeta}>{item.brand} · {item.volume}ml</p>
                        <p className={styles.cartItemPrice}>${item.price.toFixed(2)} each</p>
                      </div>
                      <div className={styles.cartItemRight}>
                        <div className={styles.qtyRow}>
                          <button className={styles.qBtn} onClick={() => setQty(item.id, item.volume, item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
                          <span className={styles.qNum}>{item.quantity}</span>
                          <button className={styles.qBtn} onClick={() => setQty(item.id, item.volume, item.quantity + 1)}>+</button>
                        </div>
                        <p className={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</p>
                        <button className={styles.removeBtn} onClick={() => removeFromCart(item.id, item.volume)}>Remove</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 1 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Shipping Information</h2>
              <div className={styles.form}>
                <Field label="Full Name" value={shipping.fullName} onChange={setSField('fullName')} error={errors.fullName} placeholder="Jane Doe" />
                <Field label="Email Address" value={shipping.email} onChange={setSField('email')} error={errors.email} placeholder="jane@example.com" type="email" />
                <Field label="Street Address" value={shipping.address} onChange={setSField('address')} error={errors.address} placeholder="123 Main Street" />
                <div className={styles.twoCol}>
                  <Field label="City" value={shipping.city} onChange={setSField('city')} error={errors.city} placeholder="New York" />
                  <Field label="ZIP Code" value={shipping.zip} onChange={setSField('zip')} error={errors.zip} placeholder="10001" />
                </div>
                <Field label="Phone Number" value={shipping.phone} onChange={setSField('phone')} error={errors.phone} placeholder="+1 555 000 0000" type="tel" />
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 2 && (
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Payment Details</h2>
<div className={styles.form}>
                <div className={styles.row}>
                  <label className={styles.label}>Card Number</label>
                  <input
                    className={`${styles.input} ${errors.card ? styles.inputErr : ''}`}
                    value={payment.card}
                    onChange={e => setPField('card')({ target: { value: formatCard(e.target.value) } })}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  {errors.card && <span className={styles.fieldErr}>{errors.card}</span>}
                </div>
                <div className={styles.twoCol}>
                  <div className={styles.row}>
                    <label className={styles.label}>Expiry</label>
                    <input
                      className={`${styles.input} ${errors.expiry ? styles.inputErr : ''}`}
                      value={payment.expiry}
                      onChange={e => setPField('expiry')({ target: { value: formatExpiry(e.target.value) } })}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    {errors.expiry && <span className={styles.fieldErr}>{errors.expiry}</span>}
                  </div>
                  <div className={styles.row}>
                    <label className={styles.label}>CVV</label>
                    <input
                      className={`${styles.input} ${errors.cvv ? styles.inputErr : ''}`}
                      value={payment.cvv}
                      onChange={e => setPField('cvv')({ target: { value: e.target.value.replace(/\D/g,'').slice(0,3) } })}
                      placeholder="•••"
                      maxLength={3}
                    />
                    {errors.cvv && <span className={styles.fieldErr}>{errors.cvv}</span>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className={styles.navBtns}>
            {step > 0 ? (
              <button className={styles.backBtn} onClick={() => setStep(s => s - 1)}>← Back</button>
            ) : (
              <button className={styles.backBtn} onClick={() => onNavigate('shop')}>← Continue Shopping</button>
            )}
            <button
              className={styles.nextBtn}
              onClick={handleNext}
              disabled={step === 0 && items.length === 0}
            >
              {step === 2 ? 'Place Order' : 'Continue →'}
            </button>
          </div>
        </div>

        <aside className={styles.aside}>
          <OrderSummary items={items} cartTotal={cartTotal} />
        </aside>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, error, placeholder, type = 'text' }) {
  return (
    <div className={styles.row}>
      <label className={styles.label}>{label}</label>
      <input
        type={type}
        className={`${styles.input} ${error ? styles.inputErr : ''}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <span className={styles.fieldErr}>{error}</span>}
    </div>
  );
}
