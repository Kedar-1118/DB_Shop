import mongoose from 'mongoose';

const unitOptionSchema = new mongoose.Schema({
  label: { type: String, required: true },
  price: { type: Number, required: true },
}, { _id: false });

const productSchema = new mongoose.Schema({
  name_en: { type: String, required: true },
  name_mr: { type: String, default: '' },
  brand: { type: String, default: '' },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  imageUrl: { type: String, default: '' },
  basePrice: { type: Number, required: true },
  isOnDeal: { type: Boolean, default: false },
  dealPrice: { type: Number, default: null },
  unitSelectorEnabled: { type: Boolean, default: false },
  unitOptions: [unitOptionSchema],
  customQtyEnabled: { type: Boolean, default: false },
  customQtyLabel: { type: String, default: 'Kitna chahiye?' },
  customerNoteEnabled: { type: Boolean, default: false },
  customerNotePlaceholder: { type: String, default: 'Add a note...' },
  stockStatus: {
    type: String,
    enum: ['in_stock', 'low_stock', 'unavailable'],
    default: 'in_stock',
  },
  lowStockThreshold: { type: Number, default: 5 },
  tags: [{ type: String }],
}, { timestamps: true });

// Index for search
productSchema.index({ name_en: 'text', name_mr: 'text', brand: 'text' });

export default mongoose.model('Product', productSchema);
