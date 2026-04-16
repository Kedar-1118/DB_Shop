import { useState } from 'react';
import { useCart } from '../../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, items, updateQuantity } = useCart();
  const cartItem = items.find(i => i.productId === product._id);
  const [qty, setQty] = useState(cartItem?.quantity || 0);

  const displayPrice = product.isOnDeal && product.dealPrice ? product.dealPrice : product.basePrice;
  const categoryName = product.categoryId?.name_en || product.brand || '';

  const handleAdd = () => {
    addToCart(product);
    setQty(1);
  };

  const handleQtyChange = (newQty) => {
    const key = `${product._id}-`;
    if (newQty <= 0) {
      updateQuantity(key, 0);
      setQty(0);
    } else {
      updateQuantity(key, newQty);
      setQty(newQty);
    }
  };

  return (
    <div className="bg-surface-container-lowest rounded-xl p-4 transition-all hover:shadow-[0_12px_40px_rgba(28,28,25,0.06)] group">
      <div className="aspect-square rounded-lg bg-surface-container overflow-hidden mb-4 relative">
        <img
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          src={product.imageUrl}
          alt={product.name_en}
          loading="lazy"
        />
        {product.isOnDeal && (
          <span className="absolute top-2 left-2 bg-secondary-container text-on-secondary-container px-2 py-0.5 rounded-md text-[10px] font-bold">
            DEAL
          </span>
        )}
        {product.stockStatus === 'unavailable' && (
          <div className="absolute inset-0 bg-surface/70 flex items-center justify-center">
            <span className="text-sm font-bold text-error">Unavailable</span>
          </div>
        )}
      </div>
      <div className="mb-4">
        <span className="text-secondary text-[10px] font-bold uppercase tracking-wider">{categoryName}</span>
        <h3 className="font-bold text-on-surface leading-tight mt-1">{product.name_en}</h3>
        {product.unitOptions?.length > 0 && (
          <p className="text-xs text-on-surface-variant mt-1">{product.unitOptions[0].label}</p>
        )}
      </div>
      <div className="flex items-center justify-between mt-auto">
        <div className="flex flex-col">
          {product.isOnDeal && product.dealPrice && (
            <span className="text-[10px] text-error line-through">₹{product.basePrice}</span>
          )}
          <span className="text-lg font-black text-primary">₹{displayPrice}</span>
        </div>
        {product.stockStatus !== 'unavailable' && (
          qty > 0 ? (
            <div className="flex items-center bg-surface-container rounded-lg p-1">
              <button onClick={() => handleQtyChange(qty - 1)} className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-dim rounded transition-colors">
                <span className="material-symbols-outlined text-sm">remove</span>
              </button>
              <span className="px-2 font-bold text-sm text-on-surface">{qty}</span>
              <button onClick={() => handleQtyChange(qty + 1)} className="w-8 h-8 flex items-center justify-center text-primary hover:bg-surface-dim rounded transition-colors">
                <span className="material-symbols-outlined text-sm">add</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="bg-secondary-container text-on-secondary-container px-4 py-2 rounded-lg text-sm font-bold active:scale-95 transition-all"
            >
              Add
            </button>
          )
        )}
      </div>
    </div>
  );
}
