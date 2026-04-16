import { useState } from 'react';
import { useCart } from '../../context/CartContext';

export default function ProductCardDetailed({ product }) {
  const { addToCart, items, updateQuantity } = useCart();
  const [selectedUnit, setSelectedUnit] = useState(
    product.unitOptions?.length > 0 ? product.unitOptions[0].label : ''
  );
  const [customQty, setCustomQty] = useState('');

  const cartKey = `${product._id}-${selectedUnit}`;
  const cartItem = items.find(i => i.key === cartKey);
  const qty = cartItem?.quantity || 0;

  const currentPrice = selectedUnit
    ? (product.unitOptions?.find(u => u.label === selectedUnit)?.price || product.basePrice)
    : (product.isOnDeal && product.dealPrice ? product.dealPrice : product.basePrice);

  const stockColors = {
    in_stock: { bg: 'text-green-600', label: 'In Stock' },
    low_stock: { bg: 'text-secondary', label: 'Low Stock' },
    unavailable: { bg: 'text-error', label: 'Unavailable' },
  };
  const stock = stockColors[product.stockStatus] || stockColors.in_stock;

  const handleAdd = () => {
    addToCart(product, selectedUnit, 1);
  };

  const handleQtyChange = (newQty) => {
    if (newQty <= 0) {
      updateQuantity(cartKey, 0);
    } else {
      updateQuantity(cartKey, newQty);
    }
  };

  return (
    <div className="flex flex-col group">
      <div className="relative mb-4 md:mb-6 aspect-[4/5] rounded-2xl md:rounded-3xl bg-surface-container-low overflow-hidden transition-all duration-500 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] group-hover:-translate-y-1">
        <img
          alt={product.name_en}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          src={product.imageUrl}
          loading="lazy"
        />
        {product.tags?.includes('bestseller') && (
          <div className="absolute top-3 left-3 md:top-4 md:left-4">
            <span className="bg-primary text-on-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              Bestseller
            </span>
          </div>
        )}
        {product.isOnDeal && (
          <div className="absolute top-3 left-3 md:top-4 md:left-4">
            <span className="bg-secondary-container text-on-secondary-container text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
              {product.dealPrice ? `${Math.round((1 - product.dealPrice / product.basePrice) * 100)}% OFF` : 'DEAL'}
            </span>
          </div>
        )}
        {product.stockStatus === 'unavailable' && (
          <div className="absolute inset-0 bg-surface/60 flex items-center justify-center">
            <span className="font-bold text-error text-lg">Unavailable</span>
          </div>
        )}
      </div>
      <div className="flex flex-col flex-grow px-1">
        <div className="flex justify-between items-start mb-1">
          <span className="text-secondary font-bold text-xs uppercase tracking-tighter">{product.brand}</span>
          <div className={`flex items-center gap-1 ${stock.bg}`}>
            <span className="material-symbols-outlined text-xs filled">check_circle</span>
            <span className="text-[10px] font-bold">{stock.label}</span>
          </div>
        </div>
        <h3 className="font-headline text-lg md:text-xl font-bold text-on-surface mb-2">{product.name_en}</h3>

        {/* Unit Selector Pills */}
        {product.unitSelectorEnabled && product.unitOptions?.length > 0 && (
          <div className="flex gap-2 mb-3 md:mb-4 flex-wrap">
            {product.unitOptions.map(opt => (
              <button
                key={opt.label}
                onClick={() => setSelectedUnit(opt.label)}
                className={`px-3 md:px-4 py-1.5 rounded-lg border-2 text-xs font-bold transition-all ${selectedUnit === opt.label
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-outline-variant text-on-surface-variant hover:border-primary'
                  }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mb-3 md:mb-4">
          <span className="text-xl md:text-2xl font-black text-on-surface">₹{currentPrice}</span>
          {product.isOnDeal && product.dealPrice && selectedUnit === '' && (
            <span className="text-sm text-outline line-through">₹{product.basePrice}</span>
          )}
        </div>

        {/* Custom Quantity Input */}
        {product.customQtyEnabled && (
          <div className="mb-3 md:mb-4">
            <label className="text-[10px] font-bold text-outline uppercase tracking-widest mb-1 block">
              {product.customQtyLabel || 'Kiti Havay?'}
            </label>
            <input
              className="w-full bg-surface-container rounded-lg border-none focus:ring-2 focus:ring-secondary text-sm font-semibold px-4 py-2"
              type="number"
              value={customQty}
              onChange={(e) => setCustomQty(e.target.value)}
              placeholder="Enter quantity"
            />
          </div>
        )}

        {/* Add to Cart / Stepper */}
        {product.stockStatus !== 'unavailable' && (
          <div className="mt-auto flex items-center gap-3">
            {qty > 0 ? (
              <>
                <div className="flex items-center bg-surface-container rounded-xl p-1">
                  <button onClick={() => handleQtyChange(qty - 1)} className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center text-primary hover:bg-surface-dim rounded-lg transition-colors">
                    <span className="material-symbols-outlined">remove</span>
                  </button>
                  <span className="px-3 md:px-4 font-bold text-on-surface">{qty}</span>
                  <button onClick={() => handleQtyChange(qty + 1)} className="w-9 h-9 md:w-10 md:h-10 flex items-center justify-center text-primary hover:bg-surface-dim rounded-lg transition-colors">
                    <span className="material-symbols-outlined">add</span>
                  </button>
                </div>
                <button className="flex-grow bg-secondary-container text-on-secondary-container font-bold py-3 md:py-3.5 rounded-xl hover:scale-[1.02] transition-all active:scale-95 shadow-sm">
                  Update Cart
                </button>
              </>
            ) : (
              <button
                onClick={handleAdd}
                className="w-full bg-primary text-on-primary font-bold py-3 md:py-3.5 rounded-xl hover:scale-[1.02] transition-all active:scale-95 shadow-sm flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-xl">add_shopping_cart</span>
                Add to Cart
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
