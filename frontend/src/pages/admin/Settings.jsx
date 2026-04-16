import { useState, useEffect } from 'react';
import { getSettings, updateSettings } from '../../services/settingsService';

export default function Settings() {
  const [form, setForm] = useState({
    storeName: '', storeNameMr: '', whatsappNumber: '',
    deliveryAreas: [], bannerItems: [],
    locationLabel: '', tagline_en: '', tagline_mr: '',
  });
  const [newArea, setNewArea] = useState('');
  const [newBanner, setNewBanner] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    getSettings().then(res => setForm(res.data)).catch(console.error);
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateSettings(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 bg-surface/85 backdrop-blur-xl z-40 px-4 md:px-8 py-4 md:py-6">
        <h1 className="text-xl md:text-2xl font-black text-primary tracking-tighter font-headline">Store Settings</h1>
        <p className="text-sm text-on-surface-variant hidden sm:block">Configure your store details and preferences.</p>
      </header>

      <div className="px-4 md:px-8 pb-8 max-w-3xl space-y-6 md:space-y-8">
        {saved && (
          <div className="bg-primary-fixed text-on-primary-fixed p-3 rounded-lg font-bold text-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">check_circle</span>
            Settings saved successfully!
          </div>
        )}

        {/* Store Info */}
        <section className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl space-y-4">
          <h2 className="font-headline font-bold text-lg">Store Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Store Name (English)</label>
              <input value={form.storeName || ''} onChange={e => setForm(f => ({ ...f, storeName: e.target.value }))}
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Store Name (Marathi)</label>
              <input value={form.storeNameMr || ''} onChange={e => setForm(f => ({ ...f, storeNameMr: e.target.value }))}
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">WhatsApp Number</label>
              <input value={form.whatsappNumber || ''} onChange={e => setForm(f => ({ ...f, whatsappNumber: e.target.value }))}
                placeholder="919876543210" className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Location Label</label>
              <input value={form.locationLabel || ''} onChange={e => setForm(f => ({ ...f, locationLabel: e.target.value }))}
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Tagline (English)</label>
              <input value={form.tagline_en || ''} onChange={e => setForm(f => ({ ...f, tagline_en: e.target.value }))}
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Tagline (Marathi)</label>
              <input value={form.tagline_mr || ''} onChange={e => setForm(f => ({ ...f, tagline_mr: e.target.value }))}
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
          </div>
        </section>

        {/* Delivery Areas */}
        <section className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl space-y-4">
          <h2 className="font-headline font-bold text-lg">Delivery Areas</h2>
          <div className="flex flex-wrap gap-2">
            {(form.deliveryAreas || []).map((area, i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-primary-fixed rounded-lg">
                <span className="text-sm font-bold text-on-primary-fixed">{area}</span>
                <button onClick={() => setForm(f => ({ ...f, deliveryAreas: f.deliveryAreas.filter((_, idx) => idx !== i) }))}
                  className="text-on-primary-fixed hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={newArea} onChange={e => setNewArea(e.target.value)} placeholder="Add area..."
              className="flex-grow bg-surface-container rounded-lg border-none text-sm px-3 py-2 focus:ring-2 focus:ring-primary"
              onKeyDown={e => { if (e.key === 'Enter' && newArea.trim()) { setForm(f => ({ ...f, deliveryAreas: [...(f.deliveryAreas || []), newArea.trim()] })); setNewArea(''); }}} />
            <button onClick={() => { if (newArea.trim()) { setForm(f => ({ ...f, deliveryAreas: [...(f.deliveryAreas || []), newArea.trim()] })); setNewArea(''); }}}
              className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-bold">Add</button>
          </div>
        </section>

        {/* Banner Items */}
        <section className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl space-y-4">
          <h2 className="font-headline font-bold text-lg">Marquee Banner Items</h2>
          <div className="space-y-2">
            {(form.bannerItems || []).map((item, i) => (
              <div key={i} className="flex items-center gap-2 p-3 bg-surface-container rounded-lg">
                <span className="text-sm flex-grow">{item}</span>
                <button onClick={() => setForm(f => ({ ...f, bannerItems: f.bannerItems.filter((_, idx) => idx !== i) }))}
                  className="text-error hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-sm">delete</span>
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={newBanner} onChange={e => setNewBanner(e.target.value)} placeholder="Add announcement..."
              className="flex-grow bg-surface-container rounded-lg border-none text-sm px-3 py-2 focus:ring-2 focus:ring-primary"
              onKeyDown={e => { if (e.key === 'Enter' && newBanner.trim()) { setForm(f => ({ ...f, bannerItems: [...(f.bannerItems || []), newBanner.trim()] })); setNewBanner(''); }}} />
            <button onClick={() => { if (newBanner.trim()) { setForm(f => ({ ...f, bannerItems: [...(f.bannerItems || []), newBanner.trim()] })); setNewBanner(''); }}}
              className="bg-primary text-on-primary px-4 py-2 rounded-lg text-sm font-bold">Add</button>
          </div>
        </section>

        {/* Save */}
        <button onClick={handleSave} disabled={saving}
          className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
          {saving ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : <span className="material-symbols-outlined">save</span>}
          Save Settings
        </button>
      </div>
    </>
  );
}
