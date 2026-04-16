import { useState, useEffect } from 'react';
import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { verifyToken } from '../../services/adminService';

const navItems = [
  { path: '/admin/dashboard', icon: 'analytics', label: 'Analytics' },
  { path: '/admin/catalogue', icon: 'inventory_2', label: 'Inventory' },
  { path: '/admin/orders', icon: 'receipt_long', label: 'Orders' },
  { path: '/admin/settings', icon: 'settings', label: 'Settings' },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin');
      return;
    }
    verifyToken()
      .then(() => setVerified(true))
      .catch(() => {
        localStorage.removeItem('admin_token');
        navigate('/admin');
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin');
  };

  if (!verified) return null;

  return (
    <div className="bg-surface-container-low text-on-surface flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="h-screen w-64 fixed left-0 top-0 bg-[#1c1c19] flex-col py-6 border-r border-white/10 z-40 hidden md:flex">
        <div className="px-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-fixed rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-on-primary-fixed filled">storefront</span>
            </div>
            <div>
              <div className="text-lg font-bold text-white tracking-tight font-headline">Admin Portal</div>
              <div className="text-[10px] uppercase tracking-widest text-[#fcf9f4]/40">Kirana Management</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-2 space-y-1">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-3 flex items-center gap-3 font-medium transition-all rounded-lg mx-2 ${
                location.pathname === item.path
                  ? 'text-[#aef2c2] bg-[#004324]'
                  : 'text-[#fcf9f4]/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="px-4 mt-auto">
          <Link
            to="/admin/products/new"
            className="w-full bg-primary text-white py-3 rounded-lg flex items-center justify-center gap-2 font-bold text-sm hover:scale-[1.02] transition-transform active:scale-95"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            Add New Product
          </Link>
          <div className="mt-6 flex items-center justify-between px-2 py-3 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container font-bold text-xs">
                AD
              </div>
              <div>
                <p className="text-xs text-white font-bold">Admin</p>
                <p className="text-[10px] text-[#fcf9f4]/50">Manager</p>
              </div>
            </div>
            <button onClick={handleLogout} className="text-[#fcf9f4]/50 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-sm">logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen pb-24 md:pb-8">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe bg-[#1c1c19]/95 backdrop-blur-xl z-50 rounded-t-2xl border-t border-outline-variant/15">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all ${
              location.pathname === item.path
                ? 'bg-primary text-white'
                : 'text-[#fcf9f4]/50 hover:bg-[#2c2c28]'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className="text-[10px] font-medium mt-1 font-body">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
