import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  storeName: { type: String, default: 'Kirana' },
  storeNameMr: { type: String, default: 'किराणा' },
  whatsappNumber: { type: String, default: '919876543210' },
  deliveryAreas: [{ type: String }],
  bannerText: { type: String, default: '' },
  bannerItems: [{ type: String }],
  featuredProductIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
  locationLabel: { type: String, default: 'Kothrud, Pune' },
  tagline_en: { type: String, default: 'Your trusted neighbourhood store' },
  tagline_mr: { type: String, default: 'आपला विश्वासू किराणा' },
}, { timestamps: true });

export default mongoose.model('Settings', settingsSchema);
