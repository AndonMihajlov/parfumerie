import React from 'react';

export default function StarRating({ rating, size = 'sm', showNumber = true }) {
  const full = Math.floor(parseFloat(rating) || 0);
  const half = (parseFloat(rating) || 0) % 1 >= 0.5;
  const fontSize = size === 'lg' ? '1.1rem' : size === 'md' ? '0.95rem' : '0.8rem';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '2px', fontSize }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span
          key={i}
          style={{
            color: i <= full ? '#f0b429' : (i === full + 1 && half) ? '#f0b429' : '#ddd',
            opacity: i === full + 1 && half ? 0.6 : 1,
          }}
        >★</span>
      ))}
      {showNumber && (
        <span style={{ color: '#999', fontSize: '0.85em', marginLeft: '4px' }}>
          {parseFloat(rating).toFixed(1)}
        </span>
      )}
    </span>
  );
}
