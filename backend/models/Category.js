import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name_en: { type: String, required: true },
  name_mr: { type: String, default: '' },
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
  icon: { type: String, default: 'category' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

// Virtual for children
categorySchema.virtual('children', {
  ref: 'Category',
  localField: '_id',
  foreignField: 'parentId',
});

categorySchema.set('toJSON', { virtuals: true });
categorySchema.set('toObject', { virtuals: true });

export default mongoose.model('Category', categorySchema);
