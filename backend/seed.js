import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category.js';
import Product from './models/Product.js';
import Settings from './models/Settings.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/kirana';

const seed = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  // Clear existing data
  await Category.deleteMany({});
  await Product.deleteMany({});
  await Settings.deleteMany({});

  // --- Categories ---
  const grains = await Category.create({ name_en: 'Grains', name_mr: 'धान्य', icon: 'bakery_dining', order: 1 });
  const rice = await Category.create({ name_en: 'Rice', name_mr: 'तांदूळ', parentId: grains._id, icon: 'rice_bowl', order: 1 });
  const wheat = await Category.create({ name_en: 'Wheat & Flour', name_mr: 'गहू आणि पीठ', parentId: grains._id, icon: 'bakery_dining', order: 2 });
  const millets = await Category.create({ name_en: 'Millets', name_mr: 'बाजरी', parentId: grains._id, icon: 'grass', order: 3 });

  const pulses = await Category.create({ name_en: 'Pulses & Dals', name_mr: 'डाळी', icon: 'potted_plant', order: 2 });
  const spices = await Category.create({ name_en: 'Spices', name_mr: 'मसाले', icon: 'skillet', order: 3 });
  const dairy = await Category.create({ name_en: 'Dairy', name_mr: 'दुग्धजन्य', icon: 'local_drink', order: 4 });
  const oils = await Category.create({ name_en: 'Oils', name_mr: 'तेल', icon: 'oil_barrel', order: 5 });
  const snacks = await Category.create({ name_en: 'Snacks', name_mr: 'स्नॅक्स', icon: 'cookie', order: 6 });

  // Sub-categories for Rice
  const basmati = await Category.create({ name_en: 'Basmati', name_mr: 'बासमती', parentId: rice._id, order: 1 });
  const kolam = await Category.create({ name_en: 'Kolam', name_mr: 'कोलम', parentId: rice._id, order: 2 });
  const indrayani = await Category.create({ name_en: 'Indrayani', name_mr: 'इंद्रायणी', parentId: rice._id, order: 3 });

  // --- Products ---
  const products = [
    {
      name_en: 'Premium Basmati Rice', name_mr: 'प्रीमियम बासमती तांदूळ',
      brand: 'Daawat', categoryId: rice._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5XMAvhF9om63x33iSHl29hORiEBg26svbWcajIzOAgn8Z01EKjdm9Ye-q4s-LcrOaXozvGB4-Tdrgrg-mHI4Fk0dSXSwCIrY6fgBI-419UOePU_peZxU0cY3W1JSNerf_7DM9cxZZKwuhBLZjBOdmT1SO0FuihlnrIyAALvT09BXqj1QRRe-RytWbs_kp3YYogyp0HraLW67fFHmApIlzBHlEW1-lS3Gty5H-5e0MjFnGxUUHGcRKaxCAzC5wsllC61MvbzVdOI4',
      basePrice: 160, isOnDeal: true, dealPrice: 120,
      unitSelectorEnabled: true,
      unitOptions: [{ label: '1kg', price: 160 }, { label: '5kg', price: 750 }, { label: '10kg', price: 1400 }],
      customQtyEnabled: true, customQtyLabel: 'Kitna chahiye? (kg)',
      stockStatus: 'in_stock', tags: ['bestseller'],
    },
    {
      name_en: 'Indrayani Rice', name_mr: 'इंद्रायणी तांदूळ',
      brand: 'Swaraj', categoryId: rice._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnAK7Zk8DAnev5PjLx0IudH8_qf2S54rEjK2pxxi6VrB-bdQd4psjgmPeCQoHOZ7JTp_MpMTJJnKDgUJn3tvJBCCGmO-mOYOgcDDAvEQaskDlfob1ZJdx1bx8dxOIj8qcIugOp7T0dHBsYcNKRhHFEvRWUqfhTmowQKUhyC0K8ZwYlQ3hwCUC8TsztgAlxOoB1IDgkCkq7PF0K-BzzqLM7zPTAA2Uf-TVzAMeujqenOeRGJ6WvQe2GvjOCrhxY6uBROfYKm75T0RY',
      basePrice: 620, isOnDeal: true, dealPrice: 540,
      unitSelectorEnabled: true,
      unitOptions: [{ label: '1kg', price: 130 }, { label: '5kg', price: 620 }],
      customQtyEnabled: true, customQtyLabel: 'Kitna chahiye? (kg)',
      stockStatus: 'in_stock', tags: ['bestseller'],
    },
    {
      name_en: 'Rozana Gold Basmati', name_mr: 'रोजाना गोल्ड बासमती',
      brand: 'Daawat', categoryId: rice._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9Q_LV4rR_Ld5qlOYCpck32W3wx1VQMhkaptF5xU1qj7kymirNylPRO6HHxGMolHs_thsWQ6UpDp4nCGaizDGxaPiBO9TKZAJEsOn_Do89HPb_OXzk0NTu-dTPRcg0n1o0rOQyVJy4Rhvk48RiqZ1MmgFEOGWyPKZOCWC2bUmxkbIcjDEbPf-GeNiq2KN1K0fCQTmCq_DcFB92Tn4qh7HVqodUAuyMNAW2UJL7rkx9iOMnPyjFM_lLfzOGAfKhPX1J60A0GKVrHH4',
      basePrice: 145,
      unitSelectorEnabled: true,
      unitOptions: [{ label: '1kg', price: 145 }, { label: '5kg', price: 680 }],
      stockStatus: 'in_stock',
    },
    {
      name_en: 'Brown Basmati Rice', name_mr: 'ब्राउन बासमती तांदूळ',
      brand: 'Organic Tattva', categoryId: rice._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6ZmDBoOD9RWD2buQUAVibLEn8cuIsh5PkCETV3rxJwpagO5boyBkF5oFgVTidCGFSPJkX9cWtsJVMeKUyAQPfqU-pUO1e-NeOj0t_cf8Pwd5ojIz16oRTgJGFQaVqn8PXhdavic01xRONuLojCRZkF-DpNdq83GtJioIY02I-UfROwj2q0c6SujjBhlffMhRpbj9yQy3zAUcSphRfrPPoOavekrJREOLDVDuoRjgak-0DA3G9GKuIGfUiVZ-C7zBObHY4pFbBYJc',
      basePrice: 210,
      unitSelectorEnabled: true,
      unitOptions: [{ label: '500g', price: 210 }, { label: '1kg', price: 395 }],
      stockStatus: 'in_stock',
    },
    {
      name_en: 'Sona Masoori Rice', name_mr: 'सोना मसूरी तांदूळ',
      brand: 'Local', categoryId: rice._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKf1XkqYuccP__mKZPJxGZcls4i-uvan-lteyoAba__D1Yn5XC1iivhiYsuRhaFOx3c8BCmwyxlNkCX-fmdx9qZpsDVmWphjFn5WwKddLlRR8_DWDXXQ1LEuvXtQZndO5-7eV7mcRbidxCZUQvGAl9k8ZQiyA0bztPMIJHVo_Zs1O9CT6N4CVSf5wpL5v7bunKbEIBhhKx6qyPRwht4nnz0oTPmMPp8aVPH0xTheLVI2s7tjYhfl_8jQmncuIuukp05OSQp37xHJ8',
      basePrice: 55,
      unitSelectorEnabled: true,
      unitOptions: [{ label: '5kg', price: 275 }, { label: '25kg', price: 1300 }],
      stockStatus: 'low_stock', lowStockThreshold: 10,
    },
    {
      name_en: 'Moong Dal Premium', name_mr: 'मूग डाळ प्रीमियम',
      brand: 'Lentils', categoryId: pulses._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbRn_62pRvkd7BWmSBi2C9Ye8JYqWXS9gcztTo-L3Y-88ed5gvK1rHrI9cyvkrpOqMe0MLVoCQWw4n6a9f5R3oqOcIDCv1e-OQsgRIWnzR_yb7Bmkyk53qKsWlqWxLITzPKrLK6hJ6jdreUJ7Z6XknfnBdOqCq8LP74C3oOG0PQBQ05-UmFUuCZRA5INVbZ1-kHY6AxWq-qF_ZzSYzqAvjsYYQcEXUJHpKzuc7WB41rM3LP8b51qNis12VWpBUYAWC-LA2BnCU_BE',
      basePrice: 95,
      stockStatus: 'in_stock',
    },
    {
      name_en: 'Toor Dal (Premium)', name_mr: 'तूर डाळ (प्रीमियम)',
      brand: 'Local', categoryId: pulses._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCak2cakalIqE47KcSHBrIOJQMmktdFfCmwyeCJodR7sN4qkU7_iiOwASu-HET0-4WCTmuxk1H6CPfWbEXG1YMSeSQFFOpJCGkouucfpOM0Vh81NngpHxH7HUQpq67aPyXodDlyp7_dTDO1avV6uGLhPevh2ugCLdKq7rxTQ9yNnNbOltfpPn46AVPJkang3mzn96AJ-fP2Oo338ho75ou39iGOUsNMYNQWh5XWCldAScMJRwSmbpzxJGy15AlRnuIP482u-G4iNdo',
      basePrice: 130,
      stockStatus: 'low_stock', lowStockThreshold: 5,
    },
    {
      name_en: 'Special Garam Masala', name_mr: 'स्पेशल गरम मसाला',
      brand: 'Spices', categoryId: spices._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGRzSbULrcmSEZ87D1dEgcDuBZj3wSWHzFzqLCClCRcrjqPJBfoAn6_o5YpkG80oVoTuwycMhgcI9RUiOz6B_T8JapHWkQ43YfjOJazm5lEddrVpFGojGP3gmDxAZprDFjhk9CrhTGTeP0fYdAztzuoFhBg-ok3hzy4RgiiDL788nXxZfvG0ZYX5wNi5EnUZGecYnHmisilou5b07DpXCLleCQhzlErIlAXt-7xRqRf5JBdrwtX8hdzpwCPM7KuFj4tb13G5p6nVA',
      basePrice: 45,
      customerNoteEnabled: true, customerNotePlaceholder: 'Any special blend preference?',
      stockStatus: 'in_stock',
    },
    {
      name_en: 'Farm Fresh Butter', name_mr: 'ताजे लोणी',
      brand: 'Dairy', categoryId: dairy._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCks0ecQMrvk628-chVnQZCW6-zb7jQx0PfZQLUlBYtc0Z03IeHcjdiR0-0XNJbzjFMZVuGZDcWsg0fQt18cMKOk13t0zYwkctdDURssIOpajVceo-OQymhQKP2YEYKxOmklvclLkpgAlJGiF8hhkpbF3hmw2W11zcU2euJRApuDp6t8kI9b3jRS2zBHw34KHGf8xeca-HBAcj-IVZUx9j8mD8uXoKkWBV0htsJY3GLWzbho6YNezBdnHpXVNwxlN9xgKqPjnNDzlM',
      basePrice: 120, isOnDeal: true, dealPrice: 105,
      stockStatus: 'in_stock',
    },
    {
      name_en: 'Organic Country Eggs', name_mr: 'ऑर्गेनिक देशी अंडी',
      brand: 'Poultry', categoryId: dairy._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfagS5laZjX2iMuDT-G2EguJzwVJTfW3rw1PePwDMfvG1cZ6rPsJI7Y3O1MiAiDEYusAnBlSDI-kHDhftoOK_tpbxVrRhIC25fl9L6xUuaapBZaYM_mNgu8j2pRGhKlTpjJCQnGkogYJDx6zxeI4CD7r-zhNhnb1E32siRnL_aNWFBoZAWUipkjghxxF7ixYLUtyTOugVSjj8Y9G9QgZoApSOzwFiKCKuvtkjEAqFedm91_n1bCkYRV8WdtmJtx9LObHEyws0TkzY',
      basePrice: 72,
      stockStatus: 'in_stock',
    },
    {
      name_en: 'Cold Pressed Groundnut Oil', name_mr: 'कोल्ड प्रेस शेंगदाणा तेल',
      brand: 'Organic', categoryId: oils._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIVGTL5WCEZAdr1SqSSzYL5e3pd3NheEwX16D3DOFAceG6BH-g2zoPr3p8fGmchPiNRFViuH2-Wh0fstOqFjLTCxOZrm3OfX2h0y2OkqRLsEzEIXZBjs3MLbgmY5n9AW3lI-mCOWxsHo6GT83foyrzIaiIf3QeNHn5HPNmUsAeINbzP3grLlQXnnnzDvNwTaV-p_cwK6HI8ck2FHwWIQ2vjYYVwb9Jf_-3b55MZkrEbod0AeZ6SzKLdhNDKlIMcHpT1vWikofUlRg',
      basePrice: 350,
      unitSelectorEnabled: true,
      unitOptions: [{ label: '500ml', price: 190 }, { label: '1L', price: 350 }, { label: '5L', price: 1600 }],
      stockStatus: 'in_stock',
    },
    {
      name_en: 'Fortune Mustard Oil', name_mr: 'फॉर्च्यून मोहरी तेल',
      brand: 'Fortune', categoryId: oils._id,
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvnfpG1v0PWaVrYGfc0gzPhud-qowHJ5rqFdLPDtaxzYNVBO64hIZzs4JQeiLHkpkCFV09rFYJ6GFABMD5-l0f2Hg6q0dP6bDzSPpB32IvXsMJMsfBUG3gCctC6ezMFIk1LFekqot1HsSoZaBRdB9jLKBv092aSFvOdtP4Fk9aS9PfJUBLy2PwZXnUjw1SCS53xgZwyuL-UNm3_snL-w_AXdISvyaXXpLp8P5mIaKK-HkVmsAoB8styovwoB5fuJRUvCIZyQdFXmk',
      basePrice: 180,
      stockStatus: 'low_stock', lowStockThreshold: 3,
    },
  ];

  const createdProducts = await Product.insertMany(products);
  console.log(`Seeded ${createdProducts.length} products`);

  // --- Settings ---
  await Settings.create({
    storeName: 'Kirana',
    storeNameMr: 'किराणा',
    whatsappNumber: '919876543210',
    deliveryAreas: ['Kothrud', 'Baner', 'Aundh', 'Shivajinagar', 'Deccan'],
    bannerItems: [
      'Fresh Alphonso Mangoes Arrived 🥭',
      'Free delivery on orders above ₹500 in Kothrud 🚚',
      'Organic Turmeric Special Offer - Buy 1 Get 1 🌿',
    ],
    locationLabel: 'Kothrud, Pune',
    tagline_en: 'Your trusted neighbourhood store',
    tagline_mr: 'आपला विश्वासू किराणा',
    featuredProductIds: createdProducts.slice(0, 4).map(p => p._id),
  });

  console.log('Seeding complete!');
  process.exit(0);
};

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
