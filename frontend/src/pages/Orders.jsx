import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Orders() {
  const { addToCart } = useCart();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('kirana_orders') || '[]');
    setOrders(stored);
  }, []);

  const handleReorder = (order) => {
    order.items.forEach(item => {
      addToCart({
        _id: item.productId || Date.now().toString(),
        name_en: item.name,
        brand: '',
        imageUrl: '',
        basePrice: item.price,
        unitOptions: [],
      }, item.variant, item.quantity);
    });
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <main className="pt-20 pb-24 md:pb-8 max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <div className="mb-8 md:mb-12">
        <h1 className="text-[2.5rem] md:text-[3.5rem] font-extrabold text-on-surface leading-none tracking-[-0.02em] mb-4 font-headline">
          Previous <br /><span className="text-primary italic">Picks</span>.
        </h1>
        <p className="text-on-surface-variant text-base md:text-lg max-w-md">
          Review your past visits and quickly reorder your household essentials with a single click.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 md:py-24 text-center">
          <div className="relative mb-8">
            <div className="absolute -inset-4 bg-tertiary-fixed blur-3xl opacity-20 rounded-full" />
            <span className="material-symbols-outlined text-[80px] text-tertiary relative" style={{ fontVariationSettings: "'FILL' 0, 'wght' 200" }}>
              shopping_basket
            </span>
          </div>
          <h2 className="text-2xl font-bold text-on-surface mb-2 font-headline">No orders yet</h2>
          <p className="text-on-surface-variant max-w-xs mx-auto mb-8">
            Your pantry looks a bit lonely. Let&apos;s fill it up with some fresh essentials.
          </p>
          <Link
            to="/"
            className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-bold hover:scale-[1.02] active:scale-95 transition-all"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4 md:space-y-6">
          {orders.map((order, index) => (
            <div
              key={order.id}
              className={`group bg-surface-container-lowest rounded-xl p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 transition-all duration-300 hover:bg-surface-container-low ${
                index === 2 ? 'md:ml-4' : ''
              }`}
            >
              <div className="flex gap-4 md:gap-6 items-center">
                <div className="h-16 w-16 md:h-20 md:w-20 rounded-lg bg-surface-container-high overflow-hidden flex-shrink-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl text-outline/30">shopping_bag</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary">{formatDate(order.date)}</span>
                    <span className="h-1 w-1 bg-outline-variant rounded-full hidden sm:block" />
                    <span className="text-xs font-medium text-on-surface-variant">Order #{order.id.toString().slice(-5)}</span>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-on-surface font-headline">{order.customerName}&apos;s Order</h3>
                  <p className="text-sm text-on-surface-variant">{order.items.length} items • ₹{order.total.toFixed(0)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 md:gap-4">
                <button className="text-sm font-bold text-on-surface-variant px-4 py-2 hover:bg-surface-container-high rounded-lg transition-colors">
                  Details
                </button>
                <button
                  onClick={() => handleReorder(order)}
                  className="bg-primary text-on-primary px-5 md:px-6 py-2.5 md:py-3 rounded-lg font-bold text-sm hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-sm">rebase_edit</span>
                  Reorder
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
