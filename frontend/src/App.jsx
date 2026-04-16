import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import BottomNav from './components/layout/BottomNav';
import CartDrawer from './components/cart/CartDrawer';

// Customer pages
import Home from './pages/Home';
import Category from './pages/Category';
import Cart from './pages/Cart';
import Orders from './pages/Orders';

// Admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import Dashboard from './pages/admin/Dashboard';
import CatalogueManager from './pages/admin/CatalogueManager';
import ProductForm from './pages/admin/ProductForm';
import Settings from './pages/admin/Settings';
import AdminOrders from './pages/admin/AdminOrders';

function CustomerLayout({ children }) {
  return (
    <div className="bg-background min-h-screen">
      <Navbar />
      {children}
      <CartDrawer />
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          {/* Customer Routes */}
          <Route path="/" element={<CustomerLayout><Home /></CustomerLayout>} />
          <Route path="/category" element={<CustomerLayout><Category /></CustomerLayout>} />
          <Route path="/category/:id" element={<CustomerLayout><Category /></CustomerLayout>} />
          <Route path="/cart" element={<CustomerLayout><Cart /></CustomerLayout>} />
          <Route path="/orders" element={<CustomerLayout><Orders /></CustomerLayout>} />

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="catalogue" element={<CatalogueManager />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="products/:id" element={<ProductForm />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
