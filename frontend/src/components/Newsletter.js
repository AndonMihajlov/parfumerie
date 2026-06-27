import React, { useState } from 'react';
import styles from './Newsletter.module.css';

export default function Newsletter() {
  const [email, setEmail]       = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]        = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Exclusive Access</p>
          <h2 className={styles.heading}>Join the Parfumerie Family</h2>
          <p className={styles.sub}>
            Subscribe for exclusive offers, new arrivals, and fragrance stories
            delivered directly to your inbox.
          </p>
        </div>

        {submitted ? (
          <div className={styles.successBox}>
            <span className={styles.successIcon}>✓</span>
            <p className={styles.successMsg}>Thank you for subscribing!</p>
            <p className={styles.successSub}>
              You're now part of the Parfumerie family.
            </p>
          </div>
        ) : (
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <div className={styles.inputRow}>
              <input
                className={`${styles.input} ${error ? styles.inputErr : ''}`}
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                aria-label="Email address"
              />
              <button type="submit" className={styles.btn}>Subscribe</button>
            </div>
            {error && <p className={styles.errMsg}>{error}</p>}
            <p className={styles.disclaimer}>
              No spam, ever. Unsubscribe at any time.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
