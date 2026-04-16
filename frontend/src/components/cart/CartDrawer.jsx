import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import { useState } from 'react';
import OrderConfirmation from './OrderConfirmation';

export default function CartDrawer() {
  const { isCartOpen, setIsCartOpen, items, cartTotal } = useCart();
  const [showConfirmation, setShowConfirmation] = useState(false);

  if (!isCartOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[60] flex justify-end">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-on-surface/20 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        />
        {/* Cart Drawer */}
        <div className="relative w-full max-w-md bg-surface-bright h-full shadow-[-12px_0_40px_rgba(0,0,0,0.08)] flex flex-col animate-slide-in">
          <div className="p-6 flex items-center justify-between">
            <h2 className="font-headline text-2xl font-bold text-primary">Your Basket</h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 space-y-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <span className="material-symbols-outlined text-6xl text-outline/30 mb-4">shopping_basket</span>
                <h3 className="font-headline font-bold text-xl text-on-surface mb-2">Your basket is empty</h3>
                <p className="text-on-surface-variant text-sm">Start adding items to your order</p>
              </div>
            ) : (
              items.map(item => <CartItem key={item.key} item={item} />)
            )}
          </div>

          {/* Footer Summary */}
          {items.length > 0 && (
            <div className="p-6 bg-surface-container-low">
              <div className="bg-secondary-fixed text-on-secondary-fixed p-3 rounded-lg mb-6 flex gap-3 items-start">
                <span className="material-symbols-outlined text-lg mt-0.5">warning</span>
                <p className="text-xs font-medium leading-relaxed">
                  Listed prices are indicative. Final prices confirmed by store before dispatch.
                </p>
              </div>
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-sm text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-headline font-bold text-xl text-primary">
                  <span>Total</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => setShowConfirmation(true)}
                className="w-full bg-primary text-on-primary py-4 rounded-xl font-headline font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                Place Order
              </button>
            </div>
          )}
        </div>
      </div>

      {showConfirmation && (
        <OrderConfirmation onClose={() => { setShowConfirmation(false); setIsCartOpen(false); }} />
      )}
    </>
  );
}
