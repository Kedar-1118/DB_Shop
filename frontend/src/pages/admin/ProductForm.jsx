import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createProduct, updateProduct, getProduct } from '../../services/productService';
import { getFlatCategories } from '../../services/categoryService';

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name_en: '', name_mr: '', brand: '', categoryId: '',
    imageUrl: '', basePrice: '', isOnDeal: false, dealPrice: '',
    unitSelectorEnabled: false, unitOptions: [],
    customQtyEnabled: false, customQtyLabel: 'Kitna chahiye?',
    customerNoteEnabled: false, customerNotePlaceholder: 'Add a note...',
    stockStatus: 'in_stock', lowStockThreshold: 5,
  });
  const [newUnit, setNewUnit] = useState({ label: '', price: '' });

  useEffect(() => {
    getFlatCategories().then(res => setCategories(res.data)).catch(console.error);
    if (isEditing) {
      getProduct(id).then(res => {
        const p = res.data;
        setForm({
          name_en: p.name_en, name_mr: p.name_mr || '', brand: p.brand || '',
          categoryId: p.categoryId?._id || p.categoryId || '',
          imageUrl: p.imageUrl || '', basePrice: p.basePrice, isOnDeal: p.isOnDeal || false,
          dealPrice: p.dealPrice || '',
          unitSelectorEnabled: p.unitSelectorEnabled || false, unitOptions: p.unitOptions || [],
          customQtyEnabled: p.customQtyEnabled || false, customQtyLabel: p.customQtyLabel || '',
          customerNoteEnabled: p.customerNoteEnabled || false, customerNotePlaceholder: p.customerNotePlaceholder || '',
          stockStatus: p.stockStatus || 'in_stock', lowStockThreshold: p.lowStockThreshold || 5,
        });
      }).catch(console.error);
    }
  }, [id, isEditing]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = { ...form, basePrice: Number(form.basePrice), dealPrice: form.dealPrice ? Number(form.dealPrice) : null };
      if (isEditing) {
        await updateProduct(id, data);
      } else {
        await createProduct(data);
      }
      navigate('/admin/catalogue');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const addUnitOption = () => {
    if (!newUnit.label || !newUnit.price) return;
    setForm(f => ({ ...f, unitOptions: [...f.unitOptions, { label: newUnit.label, price: Number(newUnit.price) }] }));
    setNewUnit({ label: '', price: '' });
  };

  const removeUnit = (idx) => {
    setForm(f => ({ ...f, unitOptions: f.unitOptions.filter((_, i) => i !== idx) }));
  };

  return (
    <>
      <header className="sticky top-0 bg-surface/85 backdrop-blur-xl z-40 px-4 md:px-8 py-4 md:py-6 flex justify-between items-center">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-primary tracking-tighter font-headline">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h1>
        </div>
        <button onClick={() => navigate(-1)} className="text-on-surface-variant hover:text-on-surface transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
      </header>

      <form onSubmit={handleSubmit} className="px-4 md:px-8 pb-8 max-w-3xl space-y-6 md:space-y-8">
        {/* Basic Info */}
        <section className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl space-y-4">
          <h2 className="font-headline font-bold text-lg">Basic Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Name (English) *</label>
              <input value={form.name_en} onChange={e => setForm(f => ({ ...f, name_en: e.target.value }))} required
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Name (Marathi)</label>
              <input value={form.name_mr} onChange={e => setForm(f => ({ ...f, name_mr: e.target.value }))}
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Brand</label>
              <input value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))}
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Category *</label>
              <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))} required
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3">
                <option value="">Select category</option>
                {categories.map(c => <option key={c._id} value={c._id}>{c.name_en}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Image URL</label>
              <input value={form.imageUrl} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))}
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" placeholder="https://..." />
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl space-y-4">
          <h2 className="font-headline font-bold text-lg">Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Base Price (₹) *</label>
              <input type="number" value={form.basePrice} onChange={e => setForm(f => ({ ...f, basePrice: e.target.value }))} required
                className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
            </div>
            <div className="flex items-end gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={form.isOnDeal} onChange={e => setForm(f => ({ ...f, isOnDeal: e.target.checked }))}
                  className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary" />
                <span className="font-bold text-sm">On Deal</span>
              </label>
              {form.isOnDeal && (
                <input type="number" value={form.dealPrice} onChange={e => setForm(f => ({ ...f, dealPrice: e.target.value }))}
                  placeholder="Deal Price" className="flex-grow bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3" />
              )}
            </div>
          </div>
        </section>

        {/* Unit Options */}
        <section className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline font-bold text-lg">Unit Selector</h2>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.unitSelectorEnabled} onChange={e => setForm(f => ({ ...f, unitSelectorEnabled: e.target.checked }))}
                className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary" />
              <span className="text-sm font-bold">Enabled</span>
            </label>
          </div>
          {form.unitSelectorEnabled && (
            <>
              <div className="flex flex-wrap gap-2">
                {form.unitOptions.map((opt, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-high rounded-lg">
                    <span className="text-sm font-bold">{opt.label} - ₹{opt.price}</span>
                    <button type="button" onClick={() => removeUnit(i)} className="text-error hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-sm">close</span>
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={newUnit.label} onChange={e => setNewUnit(u => ({ ...u, label: e.target.value }))}
                  placeholder="e.g. 1kg" className="flex-grow bg-surface-container rounded-lg border-none text-sm px-3 py-2" />
                <input type="number" value={newUnit.price} onChange={e => setNewUnit(u => ({ ...u, price: e.target.value }))}
                  placeholder="Price" className="w-24 bg-surface-container rounded-lg border-none text-sm px-3 py-2" />
                <button type="button" onClick={addUnitOption} className="bg-primary text-on-primary px-3 py-2 rounded-lg text-sm font-bold">
                  Add
                </button>
              </div>
            </>
          )}
        </section>

        {/* Toggles */}
        <section className="bg-surface-container-lowest p-4 md:p-6 rounded-2xl space-y-4">
          <h2 className="font-headline font-bold text-lg">Additional Options</h2>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.customQtyEnabled} onChange={e => setForm(f => ({ ...f, customQtyEnabled: e.target.checked }))}
              className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary" />
            <span className="font-bold text-sm">Enable Custom Quantity Input</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={form.customerNoteEnabled} onChange={e => setForm(f => ({ ...f, customerNoteEnabled: e.target.checked }))}
              className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary" />
            <span className="font-bold text-sm">Enable Customer Notes</span>
          </label>
          <div>
            <label className="block text-xs font-bold text-secondary mb-1 uppercase tracking-wider">Stock Status</label>
            <select value={form.stockStatus} onChange={e => setForm(f => ({ ...f, stockStatus: e.target.value }))}
              className="w-full bg-surface-variant/40 border-0 border-b-2 border-outline-variant/30 focus:border-secondary focus:ring-0 p-3">
              <option value="in_stock">In Stock</option>
              <option value="low_stock">Low Stock</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
        </section>

        {/* Submit */}
        <div className="flex gap-4">
          <button type="button" onClick={() => navigate(-1)}
            className="px-6 py-3 bg-surface-container-high rounded-xl font-bold text-on-surface-variant hover:bg-surface-dim transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={loading}
            className="flex-grow bg-primary text-on-primary py-3 rounded-xl font-bold hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
            {loading ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : null}
            {isEditing ? 'Save Changes' : 'Create Product'}
          </button>
        </div>
      </form>
    </>
  );
}
