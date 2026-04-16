import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/', icon: 'storefront', label: 'Home' },
  { path: '/category', icon: 'grid_view', label: 'Categories' },
  { path: '/orders', icon: 'local_shipping', label: 'Orders' },
  { path: '/cart', icon: 'person', label: 'Account' },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-3 pb-safe glass-nav z-50 rounded-t-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.04)] border-t border-outline-variant/15">
      {navItems.map(item => {
        const isActive = item.path === '/'
          ? location.pathname === '/'
          : location.pathname.startsWith(item.path);

        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center transition-all duration-300 active:scale-90 ${
              isActive
                ? 'bg-primary-fixed text-primary rounded-xl px-4 py-1.5'
                : 'text-on-surface/50 p-2 rounded-xl hover:bg-surface-container'
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
            >
              {item.icon}
            </span>
            <span className="font-body text-[10px] font-bold">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
