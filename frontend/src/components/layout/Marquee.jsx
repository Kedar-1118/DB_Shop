export default function Marquee({ items = [] }) {
  const defaultItems = [
    'Fresh Alphonso Mangoes Arrived 🥭',
    'Free delivery on orders above ₹500 in Kothrud 🚚',
    'Organic Turmeric Special Offer - Buy 1 Get 1 🌿',
  ];

  const displayItems = items.length > 0 ? items : defaultItems;
  // Duplicate items for seamless loop
  const allItems = [...displayItems, ...displayItems];

  return (
    <div className="bg-secondary-fixed text-on-secondary-fixed py-2 overflow-hidden whitespace-nowrap">
      <div className="inline-block animate-marquee font-headline font-bold text-sm">
        {allItems.map((item, i) => (
          <span key={i} className="mx-8">{item}</span>
        ))}
      </div>
    </div>
  );
}
