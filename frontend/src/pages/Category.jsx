import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ProductCardDetailed from '../components/product/ProductCardDetailed';
import { getProducts } from '../services/productService';
import { getCategories } from '../services/categoryService';

export default function Category() {
  const { id } = useParams();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [expandedCats, setExpandedCats] = useState({});
  const [selectedCategory, setSelectedCategory] = useState(id || null);
  const [sortBy, setSortBy] = useState('price_asc');
  const [showMobileCategories, setShowMobileCategories] = useState(false);

  useEffect(() => {
    getCategories().then(res => {
      setCategories(res.data);
      if (!selectedCategory && res.data.length > 0) {
        // Auto-select first subcategory if available
        const first = res.data[0];
        if (first.children?.length > 0) {
          setSelectedCategory(first.children[0]._id);
          setExpandedCats({ [first._id]: true });
        } else {
          setSelectedCategory(first._id);
        }
      }
    }).catch(console.error);
  }, []);

  useEffect(() => {
    if (id) setSelectedCategory(id);
  }, [id]);

  useEffect(() => {
    if (!selectedCategory) return;
    setLoading(true);
    getProducts({ categoryId: selectedCategory, limit: 12 })
      .then(res => {
        setProducts(res.data.products);
        setTotal(res.data.total);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [selectedCategory]);

  const toggleExpand = (catId) => {
    setExpandedCats(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  const findCategoryName = (catId) => {
    for (const cat of categories) {
      if (cat._id === catId) return cat.name_en;
      for (const child of (cat.children || [])) {
        if (child._id === catId) return child.name_en;
        for (const grandchild of (child.children || [])) {
          if (grandchild._id === catId) return grandchild.name_en;
        }
      }
    }
    return '';
  };

  const getBreadcrumb = () => {
    const trail = [{ name: 'Home', path: '/' }];
    for (const cat of categories) {
      if (cat._id === selectedCategory) {
        trail.push({ name: cat.name_en, path: `/category/${cat._id}` });
        return trail;
      }
      for (const child of (cat.children || [])) {
        if (child._id === selectedCategory) {
          trail.push({ name: cat.name_en, path: `/category/${cat._id}` });
          trail.push({ name: child.name_en, path: `/category/${child._id}` });
          return trail;
        }
        for (const gc of (child.children || [])) {
          if (gc._id === selectedCategory) {
            trail.push({ name: cat.name_en, path: `/category/${cat._id}` });
            trail.push({ name: child.name_en, path: `/category/${child._id}` });
            trail.push({ name: gc.name_en, path: `/category/${gc._id}` });
            return trail;
          }
        }
      }
    }
    return trail;
  };

  const breadcrumb = getBreadcrumb();

  return (
    <main className="pt-20 pb-24 md:pb-8 max-w-7xl mx-auto px-4 sm:px-6 py-6 md:py-8">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 mb-6 md:mb-8 text-xs font-medium text-outline uppercase tracking-widest flex-wrap">
        {breadcrumb.map((item, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <span className="material-symbols-outlined text-[10px]">chevron_right</span>}
            {i === breadcrumb.length - 1 ? (
              <span className="text-primary font-bold">{item.name}</span>
            ) : (
              <Link to={item.path} className="hover:text-primary transition-colors">{item.name}</Link>
            )}
          </span>
        ))}
      </nav>

      {/* Mobile Category Toggle */}
      <button
        onClick={() => setShowMobileCategories(!showMobileCategories)}
        className="lg:hidden w-full bg-surface-container-high text-on-surface p-3 rounded-xl font-bold text-sm flex items-center justify-between mb-4"
      >
        <span className="flex items-center gap-2">
          <span className="material-symbols-outlined">category</span>
          {findCategoryName(selectedCategory) || 'Browse Categories'}
        </span>
        <span className="material-symbols-outlined">{showMobileCategories ? 'expand_less' : 'expand_more'}</span>
      </button>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-12">
        {/* Sidebar: Category Tree */}
        <aside className={`w-full lg:w-64 flex-shrink-0 ${showMobileCategories ? 'block' : 'hidden lg:block'}`}>
          <div className="lg:sticky lg:top-28">
            <h2 className="font-headline text-lg font-bold text-on-background mb-4 md:mb-6 hidden lg:block">Categories</h2>
            <ul className="space-y-1">
              {categories.map(cat => (
                <li key={cat._id}>
                  <button
                    onClick={() => {
                      if (cat.children?.length > 0) {
                        toggleExpand(cat._id);
                      } else {
                        setSelectedCategory(cat._id);
                        setShowMobileCategories(false);
                      }
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors group ${
                      selectedCategory === cat._id
                        ? 'text-primary font-bold bg-primary-fixed'
                        : 'text-on-surface-variant hover:bg-surface-container'
                    }`}
                  >
                    <span className="font-semibold">{cat.name_en}</span>
                    {cat.children?.length > 0 && (
                      <span className={`material-symbols-outlined text-sm transition-transform ${expandedCats[cat._id] ? 'rotate-180' : ''}`}>
                        expand_more
                      </span>
                    )}
                  </button>
                  {expandedCats[cat._id] && cat.children?.length > 0 && (
                    <ul className="ml-4 mt-1 space-y-1">
                      {cat.children.map(child => (
                        <li key={child._id}>
                          <button
                            onClick={() => {
                              if (child.children?.length > 0) {
                                toggleExpand(child._id);
                              }
                              setSelectedCategory(child._id);
                              setShowMobileCategories(false);
                            }}
                            className={`w-full flex items-center justify-between p-2 rounded-lg transition-colors text-sm ${
                              selectedCategory === child._id
                                ? 'bg-primary text-on-primary font-bold shadow-sm'
                                : 'text-on-surface-variant hover:bg-surface-container'
                            }`}
                          >
                            <span>{child.name_en}</span>
                            {child.children?.length > 0 && (
                              <span className={`material-symbols-outlined text-sm transition-transform ${expandedCats[child._id] ? 'rotate-180' : ''}`}>
                                expand_more
                              </span>
                            )}
                          </button>
                          {expandedCats[child._id] && child.children?.length > 0 && (
                            <ul className="ml-4 mt-1 space-y-1">
                              {child.children.map(gc => (
                                <li key={gc._id}>
                                  <button
                                    onClick={() => { setSelectedCategory(gc._id); setShowMobileCategories(false); }}
                                    className={`block w-full text-left p-2 rounded-lg text-sm ${
                                      selectedCategory === gc._id
                                        ? 'bg-primary text-on-primary font-bold shadow-sm'
                                        : 'text-on-surface-variant hover:bg-surface-container'
                                    }`}
                                  >
                                    {gc.name_en}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>

            {/* Sidebar Promo */}
            <div className="mt-8 md:mt-12 p-6 rounded-2xl bg-secondary-fixed text-on-secondary-fixed relative overflow-hidden hidden lg:block">
              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-widest mb-1">New Arrival</p>
                <h3 className="font-headline font-bold text-lg leading-tight mb-3">Fresh Alphonso Mangoes</h3>
                <button className="px-4 py-2 bg-on-secondary-fixed text-secondary-fixed rounded-lg text-xs font-bold hover:scale-105 transition-transform">
                  Explore
                </button>
              </div>
              <span className="material-symbols-outlined absolute -bottom-4 -right-4 text-8xl opacity-10 rotate-12">nutrition</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-grow">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-3">
            <div>
              <h1 className="font-headline text-2xl md:text-3xl font-black text-on-surface tracking-tight">
                {findCategoryName(selectedCategory) || 'All Products'}
              </h1>
              <p className="text-sm text-outline mt-1">Showing {products.length} of {total} products</p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="flex-grow sm:flex-grow-0 appearance-none bg-surface-container-high border-none rounded-xl px-4 md:px-5 py-2.5 md:py-3 text-sm font-semibold focus:ring-2 focus:ring-primary"
              >
                <option value="price_asc">Sort: Price Low to High</option>
                <option value="name_asc">Sort: Name A-Z</option>
                <option value="brand">Sort: Brand</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <span className="material-symbols-outlined text-4xl text-primary animate-pulse">hourglass_top</span>
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="material-symbols-outlined text-6xl text-outline/30 mb-4">search_off</span>
              <h3 className="font-headline font-bold text-xl mb-2">No products found</h3>
              <p className="text-on-surface-variant">Try selecting a different category</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-x-8 md:gap-y-12">
              {products.map(product => (
                <ProductCardDetailed key={product._id} product={product} />
              ))}
            </div>
          )}

          {/* Load More */}
          {products.length < total && (
            <div className="mt-12 md:mt-20 flex flex-col items-center">
              <div className="w-12 h-1 bg-surface-container-highest rounded-full mb-6 md:mb-8" />
              <button className="px-8 md:px-10 py-3 md:py-4 bg-surface-container-high rounded-2xl font-bold text-on-surface-variant hover:bg-surface-dim transition-all active:scale-95 border-b-4 border-surface-dim">
                Discover More Varieties
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
