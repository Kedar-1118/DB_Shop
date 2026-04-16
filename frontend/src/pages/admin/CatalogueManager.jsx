import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, deleteProduct } from '../../services/productService';
import { getCategories, createCategory, deleteCategory } from '../../services/categoryService';

export default function CatalogueManager() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [expandedCats, setExpandedCats] = useState({});
  const [loading, setLoading] = useState(true);
  const [newCatName, setNewCatName] = useState('');
  const [showAddCat, setShowAddCat] = useState(false);
  const [showMobileTree, setShowMobileTree] = useState(false);

  const fetchCategories = async () => {
    const res = await getCategories();
    setCategories(res.data);
    if (!selectedCategory && res.data.length > 0) {
      const first = res.data[0];
      if (first.children?.length > 0) {
        setSelectedCategory(first.children[0]._id);
        setExpandedCats({ [first._id]: true });
      } else {
        setSelectedCategory(first._id);
      }
    }
  };

  useEffect(() => { fetchCategories(); }, []);

  useEffect(() => {
    if (!selectedCategory) { setLoading(false); return; }
    setLoading(true);
    getProducts({ categoryId: selectedCategory, limit: 20 })
      .then(res => { setProducts(res.data.products); setTotal(res.data.total); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  const handleAddCategory = async () => {
    if (!newCatName.trim()) return;
    await createCategory({ name_en: newCatName, name_mr: '' });
    setNewCatName('');
    setShowAddCat(false);
    fetchCategories();
  };

  const handleDeleteCategory = async (id) => {
    if (!confirm('Delete this category?')) return;
    await deleteCategory(id);
    fetchCategories();
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await deleteProduct(id);
    getProducts({ categoryId: selectedCategory, limit: 20 })
      .then(res => { setProducts(res.data.products); setTotal(res.data.total); });
  };

  const stockBadge = {
    in_stock: { className: 'bg-primary-fixed/30 text-on-primary-fixed-variant', dotClass: 'bg-primary', label: 'In Stock' },
    low_stock: { className: 'bg-secondary-fixed/30 text-on-secondary-fixed-variant', dotClass: 'bg-secondary', label: 'Low Stock' },
    unavailable: { className: 'bg-error-container text-on-error-container', dotClass: 'bg-error', label: 'Out of Stock' },
  };

  const findCatName = (id) => {
    for (const c of categories) {
      if (c._id === id) return c.name_en;
      for (const ch of c.children || []) if (ch._id === id) return ch.name_en;
    }
    return '';
  };

  return (
    <>
      <header className="sticky top-0 bg-surface/85 backdrop-blur-xl z-40 px-4 md:px-8 py-4 md:py-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-black text-primary tracking-tighter font-headline">Catalogue Manager</h1>
          <p className="text-sm text-on-surface-variant font-medium hidden sm:block">Manage categories and product attributes.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-grow sm:flex-grow-0">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-sm">search</span>
            <input className="pl-10 pr-4 py-2 bg-surface-container rounded-full border-none focus:ring-2 focus:ring-secondary text-sm w-full sm:w-64" placeholder="Search catalogue..." type="text" />
          </div>
        </div>
      </header>

      {/* Mobile Category Toggle */}
      <button
        onClick={() => setShowMobileTree(!showMobileTree)}
        className="md:hidden mx-4 mb-4 w-[calc(100%-2rem)] bg-surface-container-high text-on-surface p-3 rounded-xl font-bold text-sm flex items-center justify-between"
      >
        <span>{findCatName(selectedCategory) || 'Select Category'}</span>
        <span className="material-symbols-outlined">{showMobileTree ? 'expand_less' : 'expand_more'}</span>
      </button>

      <div className="px-4 md:px-8 flex flex-col md:flex-row gap-6 md:gap-8 pb-8">
        {/* Category Tree */}
        <section className={`w-full md:w-1/3 flex flex-col gap-4 md:gap-6 ${showMobileTree ? 'block' : 'hidden md:flex'}`}>
          <div className="bg-surface-container-low rounded-2xl p-4 md:p-6 h-fit">
            <div className="flex justify-between items-center mb-4 md:mb-6">
              <h2 className="text-lg font-bold text-on-surface font-headline">Categories</h2>
              <button onClick={() => setShowAddCat(!showAddCat)} className="text-secondary font-bold text-sm flex items-center gap-1 hover:underline">
                <span className="material-symbols-outlined text-sm">add_circle</span>
                Add
              </button>
            </div>
            {showAddCat && (
              <div className="mb-4 flex gap-2">
                <input
                  value={newCatName}
                  onChange={e => setNewCatName(e.target.value)}
                  placeholder="Category name"
                  className="flex-grow bg-surface-container rounded-lg border-none text-sm px-3 py-2 focus:ring-2 focus:ring-primary"
                  onKeyDown={e => e.key === 'Enter' && handleAddCategory()}
                />
                <button onClick={handleAddCategory} className="bg-primary text-on-primary px-3 py-2 rounded-lg text-sm font-bold">Add</button>
              </div>
            )}
            <div className="space-y-2">
              {categories.map(cat => (
                <div key={cat._id} className="space-y-1">
                  <div className="flex items-center justify-between p-3 bg-surface-container-lowest rounded-xl group">
                    <div className="flex items-center gap-3 cursor-pointer" onClick={() => {
                      if (cat.children?.length) setExpandedCats(p => ({ ...p, [cat._id]: !p[cat._id] }));
                      else { setSelectedCategory(cat._id); setShowMobileTree(false); }
                    }}>
                      <span className="material-symbols-outlined text-primary">{expandedCats[cat._id] ? 'expand_more' : 'chevron_right'}</span>
                      <span className="font-bold text-on-surface">{cat.name_en}</span>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => handleDeleteCategory(cat._id)} className="p-1 text-outline hover:text-error transition-colors">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  </div>
                  {expandedCats[cat._id] && cat.children?.map(child => (
                    <button
                      key={child._id}
                      onClick={() => { setSelectedCategory(child._id); setShowMobileTree(false); }}
                      className={`w-full text-left p-3 rounded-xl ml-6 md:ml-9 flex justify-between items-center ${
                        selectedCategory === child._id
                          ? 'bg-primary text-on-primary font-bold shadow-md'
                          : 'hover:bg-surface-container transition-colors'
                      }`}
                    >
                      <span className="font-semibold">{child.name_en}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Bulk Action */}
          <div className="bg-secondary-fixed p-4 md:p-6 rounded-2xl hidden md:block">
            <h3 className="text-on-secondary-fixed font-bold mb-2 font-headline">Quick Actions</h3>
            <p className="text-xs text-on-secondary-fixed-variant mb-4 font-medium">Mass updates on the selected category.</p>
            <button className="w-full bg-[#6b3f00] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
              <span className="material-symbols-outlined text-lg">currency_exchange</span>
              Bulk Price Update
            </button>
          </div>
        </section>

        {/* Product Table */}
        <section className="flex-1 bg-surface-container-lowest rounded-2xl md:rounded-3xl overflow-hidden shadow-sm">
          <div className="p-4 md:p-6 border-b border-outline-variant/15 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white">
            <h2 className="text-lg md:text-xl font-bold text-on-surface font-headline">
              {findCatName(selectedCategory) || 'Products'}
            </h2>
            <div className="flex gap-2">
              <Link to="/admin/products/new" className="px-3 md:px-4 py-2 rounded-xl bg-primary text-on-primary font-bold text-sm flex items-center gap-2 hover:scale-[1.02] transition-transform">
                <span className="material-symbols-outlined text-sm">add</span>
                Add
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <span className="material-symbols-outlined text-4xl text-primary animate-pulse">hourglass_top</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container/50 text-outline text-[11px] uppercase tracking-[0.1em] font-bold">
                    <th className="px-4 md:px-6 py-3 md:py-4">Product</th>
                    <th className="px-4 md:px-6 py-3 md:py-4 hidden sm:table-cell">Variants</th>
                    <th className="px-4 md:px-6 py-3 md:py-4">Price (₹)</th>
                    <th className="px-4 md:px-6 py-3 md:py-4 hidden sm:table-cell">Status</th>
                    <th className="px-4 md:px-6 py-3 md:py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {products.length === 0 ? (
                    <tr><td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant">No products in this category</td></tr>
                  ) : products.map(product => {
                    const badge = stockBadge[product.stockStatus] || stockBadge.in_stock;
                    return (
                      <tr key={product._id} className="hover:bg-surface/50 transition-colors group">
                        <td className="px-4 md:px-6 py-4 md:py-5">
                          <div className="flex items-center gap-3 md:gap-4">
                            <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl overflow-hidden bg-surface-container">
                              <img className="w-full h-full object-cover" src={product.imageUrl} alt={product.name_en} />
                            </div>
                            <div>
                              <p className="font-bold text-on-surface text-sm">{product.name_en}</p>
                              <p className="text-xs text-on-surface-variant">{product.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 md:py-5 hidden sm:table-cell">
                          <div className="flex flex-wrap gap-1">
                            {product.unitOptions?.map(u => (
                              <span key={u.label} className="px-2 py-0.5 bg-surface-container-high rounded text-[10px] font-bold text-on-surface-variant">{u.label}</span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 md:py-5">
                          <span className="font-bold text-on-surface">₹{product.basePrice}</span>
                        </td>
                        <td className="px-4 md:px-6 py-4 md:py-5 hidden sm:table-cell">
                          <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${badge.className}`}>
                            <div className={`w-2 h-2 rounded-full ${badge.dotClass}`} />
                            <span className="text-xs font-bold">{badge.label}</span>
                          </div>
                        </td>
                        <td className="px-4 md:px-6 py-4 md:py-5 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Link to={`/admin/products/${product._id}`} className="w-8 h-8 rounded-full hover:bg-surface-container-high transition-colors flex items-center justify-center">
                              <span className="material-symbols-outlined text-sm">edit</span>
                            </Link>
                            <button onClick={() => handleDeleteProduct(product._id)} className="w-8 h-8 rounded-full hover:bg-error-container transition-colors flex items-center justify-center">
                              <span className="material-symbols-outlined text-sm text-error">delete</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div className="p-4 md:p-6 border-t border-outline-variant/10 flex justify-between items-center bg-white text-sm">
            <p className="text-xs text-on-surface-variant">Showing {products.length} of {total} products</p>
          </div>
        </section>
      </div>
    </>
  );
}
