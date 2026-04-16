import { useState, useEffect } from 'react';
import { getOrders } from '../../services/orderService';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders({ limit: 30 })
      .then(res => setOrders(res.data.orders || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (ts) => new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const formatTime = (ts) => new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <span className="material-symbols-outlined text-4xl text-primary animate-pulse">hourglass_top</span>
      </div>
    );
  }

  return (
    <>
      <header className="sticky top-0 bg-surface/85 backdrop-blur-xl z-40 px-4 md:px-8 py-4 md:py-6">
        <h1 className="text-xl md:text-2xl font-black text-primary tracking-tighter font-headline">Order Management</h1>
        <p className="text-sm text-on-surface-variant hidden sm:block">Track and manage incoming WhatsApp orders.</p>
      </header>

      <div className="px-4 md:px-8 pb-8">
        <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container text-outline text-[11px] uppercase tracking-[0.1em] font-bold">
                  <th className="px-4 md:px-6 py-3">Date</th>
                  <th className="px-4 md:px-6 py-3">Customer</th>
                  <th className="px-4 md:px-6 py-3 hidden sm:table-cell">Area</th>
                  <th className="px-4 md:px-6 py-3 hidden md:table-cell">Items</th>
                  <th className="px-4 md:px-6 py-3">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {orders.length === 0 ? (
                  <tr><td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant">No orders received yet</td></tr>
                ) : orders.map(order => (
                  <tr key={order._id} className="hover:bg-surface/50 transition-colors">
                    <td className="px-4 md:px-6 py-4">
                      <p className="text-sm font-medium">{formatDate(order.createdAt)}</p>
                      <p className="text-xs text-outline">{formatTime(order.createdAt)}</p>
                    </td>
                    <td className="px-4 md:px-6 py-4">
                      <p className="font-bold text-sm">{order.customerName}</p>
                      {order.phone && <p className="text-xs text-outline">{order.phone}</p>}
                    </td>
                    <td className="px-4 md:px-6 py-4 hidden sm:table-cell text-sm text-on-surface-variant">{order.area}</td>
                    <td className="px-4 md:px-6 py-4 hidden md:table-cell">
                      <p className="text-sm text-on-surface-variant line-clamp-1">
                        {order.items.map(i => `${i.name} x${i.quantity}`).join(', ')}
                      </p>
                    </td>
                    <td className="px-4 md:px-6 py-4 font-bold text-sm">₹{order.estimatedTotal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
