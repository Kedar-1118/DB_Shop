import { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import OrderConfirmation from '../components/cart/OrderConfirmation';

export default function Cart() {
  const { items, cartTotal, cartCount } = useCart();
  const [showConfirmation, setShowConfirmation] = useState(false);

  return (
    <main className="pt-20 pb-40 md:pb-8 max-w-2xl mx-auto px-4 sm:px-6">
      {/* Indicative Pricing Banner */}
      <div className="mb-6 bg-secondary-fixed text-on-secondary-fixed p-4 rounded-xl flex gap-3 items-start">
        <span className="material-symbols-outlined text-secondary pt-0.5">info</span>
        <p className="text-sm font-medium leading-relaxed">
          Prices shown are indicative. Final amounts will be confirmed by the store owner based on actual weight and stock availability.
        </p>
      </div>

      {/* Cart Section */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 font-headline">
          Your Basket
          {cartCount > 0 && (
            <span className="bg-primary-fixed text-on-primary-fixed text-xs px-2 py-0.5 rounded-full font-bold">
              {cartCount} Items
            </span>
          )}
        </h2>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <span className="material-symbols-outlined text-6xl text-outline/30 mb-4">shopping_basket</span>
            <h3 className="font-headline font-bold text-xl mb-2">Your basket is empty</h3>
            <p className="text-on-surface-variant">Start adding items to build your order</p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.key} className="bg-surface-container-lowest p-4 rounded-2xl">
                <CartItem item={item} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Sticky Bottom Footer */}
      {items.length > 0 && (
        <footer className="fixed bottom-0 left-0 w-full glass-nav shadow-[0_-12px_40px_rgba(28,28,25,0.06)] px-6 pt-4 pb-8 z-50 rounded-t-[2.5rem]">
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="flex justify-between items-end mb-2">
              <div>
                <p className="text-xs font-bold text-outline uppercase tracking-wider">Estimated Total</p>
                <p className="text-3xl font-extrabold text-on-surface font-headline">₹{cartTotal.toFixed(2)}</p>
              </div>
              <p className="text-[10px] text-outline italic">Final price may vary</p>
            </div>
            <button
              onClick={() => setShowConfirmation(true)}
              className="w-full bg-primary text-white py-4 md:py-5 rounded-2xl font-bold flex items-center justify-center gap-3 active:scale-95 transition-transform shadow-lg shadow-primary/10"
            >
              <span className="material-symbols-outlined filled">send</span>
              Send on WhatsApp
            </button>
          </div>
        </footer>
      )}

      {showConfirmation && <OrderConfirmation onClose={() => setShowConfirmation(false)} />}
    </main>
  );
}
