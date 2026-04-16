import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('kirana_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('kirana_cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (product, variant = '', qty = 1, note = '') => {
    setItems(prev => {
      const key = `${product._id}-${variant}`;
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, quantity: i.quantity + qty } : i);
      }
      return [...prev, {
        key,
        productId: product._id,
        name: product.name_en,
        brand: product.brand,
        imageUrl: product.imageUrl,
        variant,
        price: variant
          ? (product.unitOptions?.find(u => u.label === variant)?.price || product.basePrice)
          : (product.isOnDeal && product.dealPrice ? product.dealPrice : product.basePrice),
        quantity: qty,
        note,
      }];
    });
  };

  const updateQuantity = (key, qty) => {
    if (qty <= 0) {
      removeFromCart(key);
      return;
    }
    setItems(prev => prev.map(i => i.key === key ? { ...i, quantity: qty } : i));
  };

  const updateNote = (key, note) => {
    setItems(prev => prev.map(i => i.key === key ? { ...i, note } : i));
  };

  const removeFromCart = (key) => {
    setItems(prev => prev.filter(i => i.key !== key));
  };

  const clearCart = () => setItems([]);

  const cartTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const getWhatsAppMessage = (customerName, area, phone, orderNote) => {
    let msg = `*NEW ORDER FROM KIRANA*\n`;
    msg += `-------------------------\n`;
    items.forEach(item => {
      msg += `• ${item.name}${item.variant ? ` (${item.variant})` : ''} x ${item.quantity}`;
      if (item.note) msg += `\n  _Note: ${item.note}_`;
      msg += `\n`;
    });
    msg += `-------------------------\n`;
    msg += `*Estimated Total: ₹${cartTotal.toFixed(2)}*\n\n`;
    msg += `Name: ${customerName}\n`;
    msg += `Locality: ${area}\n`;
    if (phone) msg += `Phone: ${phone}\n`;
    if (orderNote) msg += `Note: ${orderNote}\n`;
    return msg;
  };

  return (
    <CartContext.Provider value={{
      items, cartTotal, cartCount,
      addToCart, updateQuantity, updateNote, removeFromCart, clearCart,
      isCartOpen, setIsCartOpen,
      getWhatsAppMessage,
    }}>
      {children}
    </CartContext.Provider>
  );
}
