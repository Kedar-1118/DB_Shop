import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../../services/productService';
import { getCategories } from '../../services/categoryService';
import { getOrders } from '../../services/orderService';

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, categories: 0, outOfStock: 0, lowStock: [] });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [prodRes, catRes, outRes, lowRes, orderRes] = await Promise.all([
          getProducts({ limit: 1 }),
          getCategories(),
          getProducts({ status: 'unavailable', limit: 1 }),
          getProducts({ status: 'low_stock', limit: 5 }),
          getOrders({ limit: 5 }),
        ]);
        const countCategories = (cats) => cats.reduce((acc, c) => acc + 1 + (c.children ? countCategories(c.children) : 0), 0);
        setStats({
          products: prodRes.data.total,
          categories: countCategories(catRes.data),
          outOfStock: outRes.data.total,
          lowStock: lowRes.data.products,
        });
        setOrders(orderRes.data.orders || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const getInitials = (name) => name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  const formatTime = (ts) => new Date(ts).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="material-symbols-outlined text-5xl text-primary animate-pulse">analytics</span>
      </div>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-30 bg-surface/85 backdrop-blur-xl px-4 md:px-6 py-4 md:py-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-primary tracking-tight font-headline">Dashboard Overview</h2>
          <p className="text-sm text-on-surface-variant hidden sm:block">Welcome back, here is what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:block text-right">
            <p className="text-xs font-bold text-secondary">Operational Status</p>
            <p className="text-[10px] text-primary-container font-medium uppercase tracking-widest">Store Online</p>
          </div>
        </div>
      </header>

      <div className="px-4 md:px-6 space-y-6 md:space-y-8 max-w-7xl mx-auto">
        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3 md:gap-4">
          <Link to="/admin/products/new" className="bg-primary text-on-primary px-4 md:px-6 py-2.5 md:py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-[1.02] transition-transform active:scale-95 text-sm md:text-base shadow-sm">
            <span className="material-symbols-outlined">add_circle</span>
            Add Product
          </Link>
          <Link to="/admin/catalogue" className="bg-secondary-container text-on-secondary-container px-4 md:px-6 py-2.5 md:py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-[1.02] transition-transform active:scale-95 text-sm md:text-base shadow-sm">
            <span className="material-symbols-outlined">sell</span>
            Update Prices
          </Link>
        </div>

        {/* Stats Bento Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl border-b-4 border-primary/20 hover:border-primary transition-colors flex flex-col justify-between h-32 md:h-40">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-primary p-1.5 md:p-2 bg-primary-fixed rounded-lg text-sm md:text-base">inventory</span>
              <span className="text-[10px] md:text-xs font-bold text-primary px-2 py-1 bg-primary-fixed rounded-full hidden sm:block">Active</span>
            </div>
            <div>
              <p className="text-xs md:text-sm font-medium text-on-surface-variant">Total Products</p>
              <p className="text-2xl md:text-3xl font-black text-on-surface tracking-tighter leading-none mt-1">{stats.products}</p>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl border-b-4 border-secondary/20 hover:border-secondary transition-colors flex flex-col justify-between h-32 md:h-40">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary p-1.5 md:p-2 bg-secondary-fixed rounded-lg text-sm md:text-base">category</span>
            </div>
            <div>
              <p className="text-xs md:text-sm font-medium text-on-surface-variant">Active Categories</p>
              <p className="text-2xl md:text-3xl font-black text-on-surface tracking-tighter leading-none mt-1">{stats.categories}</p>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl border-b-4 border-error/20 hover:border-error transition-colors flex flex-col justify-between h-32 md:h-40">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-error p-1.5 md:p-2 bg-error-container rounded-lg text-sm md:text-base">error_outline</span>
            </div>
            <div>
              <p className="text-xs md:text-sm font-medium text-on-surface-variant">Out of Stock</p>
              <p className="text-2xl md:text-3xl font-black text-on-surface tracking-tighter leading-none mt-1">{stats.outOfStock}</p>
            </div>
          </div>

          <div className="bg-primary text-on-primary p-4 md:p-6 rounded-2xl shadow-xl flex flex-col justify-between h-32 md:h-40 overflow-hidden relative group col-span-2 lg:col-span-1">
            <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-125 transition-transform duration-700">
              <span className="material-symbols-outlined text-8xl md:text-9xl filled">schedule</span>
            </div>
            <div className="flex justify-between items-start relative z-10">
              <span className="material-symbols-outlined text-primary-fixed p-1.5 md:p-2 bg-white/10 backdrop-blur rounded-lg text-sm md:text-base">shopping_bag</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary-fixed">Live</span>
            </div>
            <div className="relative z-10">
              <p className="text-xs md:text-sm font-medium text-on-primary-container">Last Order</p>
              <p className="text-xl md:text-2xl font-black tracking-tight mt-1">
                {orders.length > 0 ? formatTime(orders[0].createdAt) : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 pb-8 md:pb-12">
          {/* Recent Orders */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg md:text-xl font-bold tracking-tight text-on-surface flex items-center gap-2 font-headline">
                <span className="material-symbols-outlined text-primary">forum</span>
                Recent Orders
              </h3>
              <Link to="/admin/orders" className="text-sm font-bold text-secondary hover:underline">View All</Link>
            </div>
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-container text-on-surface-variant">
                      <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-bold uppercase tracking-widest">Time</th>
                      <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-bold uppercase tracking-widest">Customer</th>
                      <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-bold uppercase tracking-widest hidden sm:table-cell">Items</th>
                      <th className="px-4 md:px-6 py-3 md:py-4 text-[10px] font-bold uppercase tracking-widest">Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container">
                    {orders.length === 0 ? (
                      <tr><td colSpan={4} className="px-6 py-8 text-center text-on-surface-variant">No orders yet</td></tr>
                    ) : (
                      orders.map(order => (
                        <tr key={order._id} className="hover:bg-surface-container-low transition-colors">
                          <td className="px-4 md:px-6 py-4 md:py-5 whitespace-nowrap">
                            <p className="text-sm font-medium text-on-surface">{formatTime(order.createdAt)}</p>
                          </td>
                          <td className="px-4 md:px-6 py-4 md:py-5 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-bold text-xs">
                                {getInitials(order.customerName)}
                              </div>
                              <p className="text-sm font-bold">{order.customerName}</p>
                            </div>
                          </td>
                          <td className="px-4 md:px-6 py-4 md:py-5 hidden sm:table-cell">
                            <p className="text-sm text-on-surface-variant line-clamp-1">
                              {order.items.map(i => `${i.name} x${i.quantity}`).join(', ')}
                            </p>
                          </td>
                          <td className="px-4 md:px-6 py-4 md:py-5">
                            <span className="font-bold text-sm">₹{order.estimatedTotal}</span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Stock Monitoring */}
          <div className="space-y-4 md:space-y-6">
            <h3 className="text-lg md:text-xl font-bold tracking-tight text-on-surface font-headline">Stock Monitoring</h3>
            <div className="bg-white p-4 md:p-6 rounded-2xl space-y-4 shadow-sm">
              {stats.lowStock.length === 0 ? (
                <p className="text-sm text-on-surface-variant text-center py-4">All stock levels healthy</p>
              ) : (
                stats.lowStock.map(product => (
                  <div key={product._id} className="flex items-start gap-3 md:gap-4">
                    <img
                      className="w-12 h-12 md:w-16 md:h-16 rounded-xl object-cover"
                      src={product.imageUrl}
                      alt={product.name_en}
                    />
                    <div className="flex-1">
                      <h4 className="font-bold text-on-surface text-sm">{product.name_en}</h4>
                      <div className="w-full bg-surface-container h-2 rounded-full mt-2">
                        <div className="bg-error w-[15%] h-full rounded-full" />
                      </div>
                      <p className="text-[10px] font-bold text-error uppercase mt-1">Low Stock</p>
                    </div>
                  </div>
                ))
              )}
              <Link to="/admin/catalogue" className="w-full py-3 md:py-4 bg-surface-container hover:bg-surface-container-highest transition-colors rounded-xl font-bold text-primary flex items-center justify-center gap-2 text-sm">
                Manage Inventory
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </Link>
            </div>

            {/* Market Tip */}
            <div className="bg-secondary-fixed text-on-secondary-fixed p-4 md:p-6 rounded-2xl relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Market Tip</p>
                <h4 className="text-base md:text-lg font-black mt-1 leading-tight font-headline">Mango season starting soon.</h4>
                <p className="text-sm mt-2 opacity-80">Update your hero categories to include fresh selections.</p>
              </div>
              <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-7xl md:text-8xl opacity-10 group-hover:scale-110 transition-transform duration-500">trending_up</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
