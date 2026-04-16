import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  name: { type: String, required: true },
  variant: { type: String, default: '' },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  note: { type: String, default: '' },
}, { _id: false });

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  area: { type: String, required: true },
  phone: { type: String, default: '' },
  note: { type: String, default: '' },
  items: [orderItemSchema],
  estimatedTotal: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
