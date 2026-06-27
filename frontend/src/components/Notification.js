import React, { useEffect } from 'react';
import styles from './Notification.module.css';

export default function Notification({ notifications, onDismiss }) {
  return (
    <div className={styles.container}>
      {notifications.map(n => (
        <NotificationItem key={n.id} notification={n} onDismiss={onDismiss} />
      ))}
    </div>
  );
}

function NotificationItem({ notification, onDismiss }) {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(notification.id), 3500);
    return () => clearTimeout(t);
  }, [notification.id, onDismiss]);

  return (
    <div className={`${styles.item} ${styles[notification.type]}`}>
      <span className={styles.icon}>{notification.type === 'success' ? '✓' : '✕'}</span>
      <span className={styles.message}>{notification.message}</span>
      <button className={styles.close} onClick={() => onDismiss(notification.id)}>×</button>
    </div>
  );
}
