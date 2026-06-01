import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, index: true },
    brand: { type: String, required: true },
    category: { type: String, required: true, index: true },
    description: String,
    images: {
      main: String,
      side: String,
      back: String,
      gallery: [String],
    },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    discountPercent: { type: Number, default: 0 },
    rating: { type: Number, default: 4.0 },
    reviewCount: { type: Number, default: 0 },
    stock: { type: Number, default: 50 },
    popularity: { type: Number, default: 0 },
    tags: [String],
    isNew: { type: Boolean, default: false },
    isFlashSale: { type: Boolean, default: false },
    studentDiscount: { type: Boolean, default: false },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', brand: 'text', tags: 'text' });

export default mongoose.model('Product', productSchema);
