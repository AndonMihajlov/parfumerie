import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

export function calcVolumePrice(basePrice, baseVolume, selectedVolume) {
  const ppm = parseFloat(basePrice) / (baseVolume || 100);
  const raw = ppm * selectedVolume;
  if (selectedVolume < (baseVolume || 100)) return Math.round(raw * 1.15);
  if (selectedVolume > (baseVolume || 100)) return Math.round(raw * 0.92);
  return Math.round(raw);
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const key = `${action.item.id}-${action.item.volume}`;
      const existing = state.find(i => `${i.id}-${i.volume}` === key);
      if (existing) {
        return state.map(i =>
          `${i.id}-${i.volume}` === key ? { ...i, quantity: i.quantity + action.item.quantity } : i
        );
      }
      return [...state, action.item];
    }
    case 'REMOVE':
      return state.filter(i => `${i.id}-${i.volume}` !== action.key);
    case 'SET_QTY':
      return state.map(i =>
        `${i.id}-${i.volume}` === action.key ? { ...i, quantity: Math.max(1, action.quantity) } : i
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], () => {
    try { return JSON.parse(localStorage.getItem('parfumerie_cart')) || []; }
    catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem('parfumerie_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (perfume, quantity = 1, volume = null) => {
    const vol = volume || perfume.volume_ml || 100;
    const price = calcVolumePrice(perfume.price, perfume.volume_ml || 100, vol);
    dispatch({
      type: 'ADD',
      item: { id: perfume.id, name: perfume.name, brand: perfume.brand, image_url: perfume.image_url, volume: vol, price, quantity },
    });
  };

  const removeFromCart = (id, volume) => dispatch({ type: 'REMOVE', key: `${id}-${volume}` });
  const setQty = (id, volume, quantity) => dispatch({ type: 'SET_QTY', key: `${id}-${volume}`, quantity });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const cartCount = items.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, setQty, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() { return useContext(CartContext); }
