import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { createOrder } from '../../services/orderService';
import { getSettings } from '../../services/settingsService';
import { useEffect } from 'react';

export default function OrderConfirmation({ onClose }) {
  const { items, cartTotal, getWhatsAppMessage, clearCart } = useCart();
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('919876543210');

  useEffect(() => {
    getSettings().then(res => {
      if (res.data.whatsappNumber) setWhatsappNumber(res.data.whatsappNumber);
    }).catch(() => {});
  }, []);

  const previewMessage = getWhatsAppMessage(name || 'Customer', area || 'N/A', phone, note);

  const handleSend = async () => {
    if (!name.trim() || !area.trim()) return;

    // Save order to backend
    try {
      await createOrder({
        customerName: name,
        area,
        phone,
        note,
        items: items.map(i => ({
          productId: i.productId,
          name: i.name,
          variant: i.variant,
          quantity: i.quantity,
          price: i.price,
          note: i.note,
        })),
        estimatedTotal: cartTotal,
      });
    } catch (err) {
      console.error('Order save error:', err);
    }

    // Save to localStorage history
    const history = JSON.parse(localStorage.getItem('kirana_orders') || '[]');
    history.unshift({
      id: Date.now(),
      date: new Date().toISOString(),
      customerName: name,
      area,
      items: items.map(i => ({ name: i.name, variant: i.variant, quantity: i.quantity, price: i.price })),
      total: cartTotal,
    });
    localStorage.setItem('kirana_orders', JSON.stringify(history.slice(0, 50)));

    // Open WhatsApp
    const message = getWhatsAppMessage(name, area, phone, note);
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');

    clearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-on-surface/40 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="p-6 md:p-8 border-b border-outline-variant/15">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-headline text-2xl md:text-3xl font-black text-primary tracking-tight">One last step.</h3>
              <p className="text-on-surface-variant mt-1 text-sm md:text-base">Complete your details to send the order via WhatsApp.</p>
            </div>
            <button onClick={onClose} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>
        <div className="p-6 md:p-8 space-y-5 md:space-y-6">
          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Full Name *</label>
              <input
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 transition-colors p-3 font-medium"
                placeholder="e.g. Rahul Sharma"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Locality *</label>
              <input
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 transition-colors p-3 font-medium"
                placeholder="e.g. Bandra West"
                value={area}
                onChange={e => setArea(e.target.value)}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">WhatsApp Phone</label>
              <input
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 transition-colors p-3 font-medium"
                placeholder="+91 98XXX XXXXX"
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </div>
          </div>

          {/* WhatsApp Preview */}
          <div className="bg-[#e7f3ef] rounded-xl p-5 relative">
            <div className="absolute -top-3 left-4 bg-whatsapp text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
              WhatsApp Preview
            </div>
            <div className="font-mono text-xs text-primary leading-relaxed whitespace-pre-line mt-2">
              {previewMessage}
            </div>
          </div>

          <button
            onClick={handleSend}
            disabled={!name.trim() || !area.trim()}
            className="w-full bg-whatsapp text-white py-4 rounded-xl font-headline font-black text-lg hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="material-symbols-outlined filled">chat</span>
            Send on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
