import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from '../../services/adminService';

export default function AdminLogin() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await adminLogin(pin);
      localStorage.setItem('admin_token', res.data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      setError('Invalid PIN. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1c1c19] flex items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary-fixed rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-on-primary-fixed text-3xl filled">storefront</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight font-headline">Admin Portal</h1>
          <p className="text-[#fcf9f4]/50 text-sm mt-2">Enter your PIN to access the management dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-secondary-fixed-dim mb-2 uppercase tracking-widest">
              Admin PIN
            </label>
            <input
              type="password"
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
              placeholder="• • • •"
              className="w-full bg-[#2c2c28] border-none rounded-xl px-5 py-4 text-white text-center text-2xl tracking-[0.5em] font-bold focus:ring-2 focus:ring-primary-fixed placeholder:text-[#fcf9f4]/20"
              autoFocus
            />
          </div>

          {error && (
            <div className="bg-error-container/20 text-error text-sm font-medium p-3 rounded-lg text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={pin.length < 4 || loading}
            className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
            ) : (
              <>
                <span className="material-symbols-outlined">lock_open</span>
                Access Dashboard
              </>
            )}
          </button>
        </form>

        <p className="text-center text-[#fcf9f4]/30 text-xs mt-8">
          Default PIN: 1234 (change in production)
        </p>
      </div>
    </div>
  );
}
