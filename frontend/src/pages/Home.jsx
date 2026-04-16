import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import Marquee from '../components/layout/Marquee';
import { getProducts } from '../services/productService';
import { getCategories } from '../services/categoryService';
import { getSettings } from '../services/settingsService';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [dealProducts, setDealProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, dealRes, catRes, setRes] = await Promise.all([
          getProducts({ limit: 8 }),
          getProducts({ deal: 'true', limit: 4 }),
          getCategories(),
          getSettings(),
        ]);
        setProducts(prodRes.data.products);
        setDealProducts(dealRes.data.products);
        setCategories(catRes.data);
        setSettings(setRes.data);
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const categoryIcons = {
    'Grains': 'bakery_dining',
    'Pulses & Dals': 'potted_plant',
    'Spices': 'skillet',
    'Oils': 'oil_barrel',
    'Snacks': 'cookie',
    'Dairy': 'local_drink',
  };

  if (loading) {
    return (
      <div className="pt-20 pb-24 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <span className="material-symbols-outlined text-5xl text-primary animate-pulse">storefront</span>
          <p className="text-on-surface-variant mt-4">Loading your neighbourhood store...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Marquee items={settings?.bannerItems || []} />
      <main className="pt-20 pb-24 md:pb-8 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Hero Section */}
        <section className="relative mt-4 mb-8 md:mb-12 rounded-xl overflow-hidden min-h-[300px] md:min-h-[460px] flex items-end md:items-center">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeqDacTEY838qgzM9bDstoUZ3_ZIsDt_Wfnqf2_VqTdFFVLh42KBxhxRjMxBrcgSNFRPIr9vkRZ3BBO6vosfF7rlYwlq31fCKNQAiZLkcY2i6wiPtreMhyP5AE3TychlCzzdspRZW1lDckdXj_ZPwAFgIOL7JL_GVMZJh-ojNY5AbpSGvVFBysZHiSbXhxDkcG932Yr7q6FmTBBc4C59F1aa2Oa9grlyXMrbBjtGGARENdZunwVEaNeZddphcIDJys6_WguHKcfXA"
              alt="Store interior"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-primary/90 md:from-primary/80 via-primary/40 to-transparent" />
          </div>
          <div className="relative z-10 p-6 md:p-16 max-w-2xl w-full">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-surface-container-lowest/20 backdrop-blur-md rounded-full text-primary-fixed mb-4 md:mb-6">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <span className="text-xs font-bold uppercase tracking-wider">{settings?.locationLabel || 'Palashi(station)'}</span>
            </div>
            <h1 className="text-3xl md:text-6xl font-black text-on-primary leading-[1.1] mb-4 md:mb-6 tracking-tight font-headline">
              {settings?.tagline_mr || 'आपला विश्वासू किराणा'} <br />
              <span className="text-primary-fixed text-xl md:text-3xl">{settings?.tagline_en || 'Your trusted neighbourhood store'}</span>
            </h1>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <button className="bg-whatsapp text-white px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform active:scale-95">
                <span className="material-symbols-outlined">message</span>
                WhatsApp Quick Order
              </button>
              <Link
                to="/category"
                className="bg-surface-container-lowest text-primary px-6 md:px-8 py-3 md:py-4 rounded-lg font-bold text-center hover:scale-[1.02] transition-transform active:scale-95"
              >
                Browse Catalog
              </Link>
            </div>
          </div>
        </section>

        {/* Category Strip */}
        <section className="mb-8 md:mb-12">
          <div className="flex items-center justify-between mb-4 px-2">
            <h2 className="text-lg font-bold text-on-surface font-headline">Browse by Category</h2>
            <Link to="/category" className="text-secondary font-bold text-sm">View All</Link>
          </div>
          <div className="flex gap-3 md:gap-4 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
            {categories.filter(c => !c.parentId).map((cat, i) => (
              <Link
                key={cat._id}
                to={`/category/${cat._id}`}
                className={`flex-none px-5 md:px-6 py-2.5 md:py-3 rounded-full font-bold flex items-center gap-2 cursor-pointer transition-colors text-sm ${i === 0
                  ? 'bg-primary-fixed text-on-primary-fixed shadow-sm'
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                  }`}
              >
                <span className="material-symbols-outlined text-lg">{categoryIcons[cat.name_en] || cat.icon || 'category'}</span>
                {cat.name_en}
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Deals - Bento Style */}
        {dealProducts.length > 0 && (
          <section className="mb-10 md:mb-16">
            <div className="flex flex-col gap-2 mb-6">
              <span className="text-secondary font-bold tracking-widest text-xs uppercase">Curated Picks</span>
              <h2 className="text-2xl md:text-3xl font-black text-on-surface font-headline">This week&apos;s deals</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
              <div className="md:col-span-8 bg-secondary-fixed rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[240px] md:min-h-[320px] relative overflow-hidden group">
                <div className="relative z-10 max-w-sm">
                  <span className="bg-secondary text-on-secondary px-3 py-1 rounded-full text-xs font-bold mb-3 md:mb-4 inline-block">FESTIVAL SPECIAL</span>
                  <h3 className="text-2xl md:text-4xl font-black text-on-secondary-fixed mb-3 md:mb-4 font-headline">
                    {dealProducts[0]?.name_en || 'Premium Basmati Rice'}
                  </h3>
                  <p className="text-on-secondary-fixed-variant text-base md:text-lg font-medium mb-4 md:mb-6">
                    Flat {dealProducts[0]?.dealPrice ? Math.round((1 - dealProducts[0].dealPrice / dealProducts[0].basePrice) * 100) : 20}% off this week only.
                  </p>
                  <Link to="/category" className="bg-secondary text-on-secondary px-5 md:px-6 py-2.5 md:py-3 rounded-lg font-bold inline-flex items-center gap-2 group-hover:scale-105 transition-transform">
                    Grab Offer <span className="material-symbols-outlined">trending_flat</span>
                  </Link>
                </div>
                {dealProducts[0]?.imageUrl && (
                  <img
                    className="absolute right-[-10%] bottom-[-10%] w-2/3 h-full object-contain mix-blend-multiply opacity-80 group-hover:scale-110 transition-transform duration-500"
                    src={dealProducts[0].imageUrl}
                    alt={dealProducts[0].name_en}
                  />
                )}
              </div>
              <div className="md:col-span-4 bg-tertiary-fixed rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[200px] md:min-h-[320px] relative overflow-hidden group">
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-black text-on-tertiary-fixed mb-2 font-headline">
                    {dealProducts[1]?.name_en || 'Organic Cold-Pressed Oils'}
                  </h3>
                  <p className="text-on-tertiary-fixed-variant font-medium">Healthy choices for your family.</p>
                </div>
                <div className="relative z-10">
                  <Link to="/category" className="text-on-tertiary-fixed font-bold border-b-2 border-on-tertiary-fixed pb-1">
                    Shop Collection
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Product Grid */}
        <section className="pb-8">
          <div className="flex items-end justify-between mb-6 md:mb-8">
            <div>
              <h2 className="text-xl md:text-2xl font-black text-on-surface font-headline">Essentials for Home</h2>
              <p className="text-on-surface-variant text-sm">Handpicked quality for your daily needs</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
