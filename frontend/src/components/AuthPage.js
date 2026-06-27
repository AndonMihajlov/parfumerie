import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import styles from './AuthPage.module.css';

export default function AuthPage({ onNavigate, onSuccess }) {
  const { login, register } = useAuth();
  const [tab, setTab] = useState('signin');

  // Sign-in state
  const [siEmail,    setSiEmail]    = useState('');
  const [siPassword, setSiPassword] = useState('');
  const [siShowPw,   setSiShowPw]   = useState(false);
  const [siError,    setSiError]    = useState('');
  const [siLoading,  setSiLoading]  = useState(false);

  // Register state
  const [rName,     setRName]     = useState('');
  const [rEmail,    setREmail]    = useState('');
  const [rPassword, setRPassword] = useState('');
  const [rShowPw,   setRShowPw]   = useState(false);
  const [rError,    setRError]    = useState('');
  const [rLoading,  setRLoading]  = useState(false);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setSiError('');
    if (!siEmail || !siPassword) { setSiError('Please fill in all fields.'); return; }
    setSiLoading(true);
    try {
      const user = await login(siEmail, siPassword);
      onSuccess(user);
    } catch (err) {
      setSiError(err.message || 'Login failed. Please try again.');
    } finally {
      setSiLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRError('');
    if (!rName || !rEmail || !rPassword) { setRError('Please fill in all fields.'); return; }
    if (rPassword.length < 6) { setRError('Password must be at least 6 characters.'); return; }
    setRLoading(true);
    try {
      const user = await register(rName, rEmail, rPassword);
      onSuccess(user);
    } catch (err) {
      setRError(err.message || 'Registration failed. Please try again.');
    } finally {
      setRLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <button className={styles.backLink} onClick={() => onNavigate('shop')}>
        ← Back to Shop
      </button>

      <div className={styles.card}>
        <div className={styles.cardTop}>
          <div className={styles.logoMark}>P</div>
          <h1 className={styles.cardTitle}>
            {tab === 'signin' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className={styles.cardSub}>
            {tab === 'signin'
              ? 'Sign in to your Parfumerie account'
              : 'Join the Parfumerie family today'}
          </p>
        </div>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'signin' ? styles.tabActive : ''}`}
            onClick={() => { setTab('signin'); setSiError(''); setRError(''); }}
          >
            Sign In
          </button>
          <button
            className={`${styles.tab} ${tab === 'register' ? styles.tabActive : ''}`}
            onClick={() => { setTab('register'); setSiError(''); setRError(''); }}
          >
            Create Account
          </button>
        </div>

        {tab === 'signin' ? (
          <form className={styles.form} onSubmit={handleSignIn} noValidate>
            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <input
                className={styles.input}
                type="email"
                placeholder="your@email.com"
                value={siEmail}
                onChange={e => { setSiEmail(e.target.value); setSiError(''); }}
                autoFocus
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Password</label>
              <div className={styles.pwWrap}>
                <input
                  className={styles.input}
                  type={siShowPw ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={siPassword}
                  onChange={e => { setSiPassword(e.target.value); setSiError(''); }}
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setSiShowPw(o => !o)}
                  aria-label={siShowPw ? 'Hide password' : 'Show password'}
                >
                  {siShowPw ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {siError && <p className={styles.errorMsg}>{siError}</p>}

            <button type="submit" className={styles.submitBtn} disabled={siLoading}>
              {siLoading ? 'Signing in…' : 'Sign In'}
            </button>

            <p className={styles.switchText}>
              Don&apos;t have an account?{' '}
              <button type="button" className={styles.switchBtn} onClick={() => setTab('register')}>
                Create one
              </button>
            </p>
          </form>
        ) : (
          <form className={styles.form} onSubmit={handleRegister} noValidate>
            <div className={styles.field}>
              <label className={styles.label}>Full Name</label>
              <input
                className={styles.input}
                type="text"
                placeholder="Jane Doe"
                value={rName}
                onChange={e => { setRName(e.target.value); setRError(''); }}
                autoFocus
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Email</label>
              <input
                className={styles.input}
                type="email"
                placeholder="your@email.com"
                value={rEmail}
                onChange={e => { setREmail(e.target.value); setRError(''); }}
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Password</label>
              <div className={styles.pwWrap}>
                <input
                  className={styles.input}
                  type={rShowPw ? 'text' : 'password'}
                  placeholder="Minimum 6 characters"
                  value={rPassword}
                  onChange={e => { setRPassword(e.target.value); setRError(''); }}
                />
                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setRShowPw(o => !o)}
                  aria-label={rShowPw ? 'Hide password' : 'Show password'}
                >
                  {rShowPw ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {rError && <p className={styles.errorMsg}>{rError}</p>}

            <button type="submit" className={styles.submitBtn} disabled={rLoading}>
              {rLoading ? 'Creating account…' : 'Create Account'}
            </button>

            <p className={styles.switchText}>
              Already have an account?{' '}
              <button type="button" className={styles.switchBtn} onClick={() => setTab('signin')}>
                Sign in
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}
