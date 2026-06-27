import React, { createContext, useContext, useState, useEffect } from 'react';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('parfumerie_wishlist')) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('parfumerie_wishlist', JSON.stringify(items));
  }, [items]);

  const toggleWishlist = (perfume) => {
    setItems(prev =>
      prev.find(p => p.id === perfume.id)
        ? prev.filter(p => p.id !== perfume.id)
        : [...prev, perfume]
    );
  };

  const isInWishlist = (id) => items.some(p => p.id === id);

  return (
    <WishlistContext.Provider value={{ items, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() { return useContext(WishlistContext); }
