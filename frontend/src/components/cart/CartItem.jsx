import { useCart } from '../../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 group">
      <div className="w-20 h-20 rounded-lg overflow-hidden bg-surface-container flex-shrink-0">
        <img className="w-full h-full object-cover" src={item.imageUrl} alt={item.name} loading="lazy" />
      </div>
      <div className="flex-1">
        <div className="flex justify-between items-start mb-1">
          <h4 className="font-headline font-bold text-on-surface">{item.name}</h4>
          <button
            onClick={() => removeFromCart(item.key)}
            className="text-outline hover:text-error transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">delete</span>
          </button>
        </div>
        {item.variant && <p className="text-sm text-secondary font-medium">{item.variant}</p>}
        {item.brand && !item.variant && <p className="text-xs text-secondary font-bold uppercase tracking-wider">{item.brand}</p>}
        {item.note && <p className="text-xs text-on-surface-variant italic mt-1">Note: {item.note}</p>}
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center bg-surface-container rounded-lg p-1">
            <button
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-sm">remove</span>
            </button>
            <span className="px-3 text-sm font-bold">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-sm">add</span>
            </button>
          </div>
          <span className="font-headline font-bold text-on-surface">₹{(item.price * item.quantity).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
