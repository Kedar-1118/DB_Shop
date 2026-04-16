import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  return (
    <nav className="glass-nav fixed top-0 z-50 w-full shadow-[0_12px_40px_rgba(28,28,25,0.04)]">
      <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-black text-primary tracking-tighter font-headline">
            Kirana
          </Link>
          <div className="hidden md:flex gap-6 items-center">
            <Link
              to="/"
              className={`font-headline text-sm tracking-tight transition-transform duration-200 hover:scale-[1.02] ${
                location.pathname === '/' ? 'text-primary font-bold border-b-2 border-primary' : 'text-on-surface/60'
              }`}
            >
              Home
            </Link>
            <Link
              to="/category"
              className={`font-headline text-sm tracking-tight transition-transform duration-200 hover:scale-[1.02] ${
                location.pathname.startsWith('/category') ? 'text-primary font-bold border-b-2 border-primary' : 'text-on-surface/60'
              }`}
            >
              Categories
            </Link>
            <Link
              to="/orders"
              className={`font-headline text-sm tracking-tight transition-transform duration-200 hover:scale-[1.02] ${
                location.pathname === '/orders' ? 'text-primary font-bold border-b-2 border-primary' : 'text-on-surface/60'
              }`}
            >
              Orders
            </Link>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-primary font-bold text-sm hidden sm:block font-headline">
            मराठी / English
          </button>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative active:scale-95 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-primary text-2xl">shopping_cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary-container text-on-secondary-container text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
