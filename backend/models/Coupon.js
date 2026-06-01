import mongoose from 'mongoose';

const couponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true },
    description: String,
    discountType: { type: String, enum: ['percent', 'flat'], default: 'percent' },
    discountValue: { type: Number, required: true },
    minOrder: { type: Number, default: 0 },
    maxDiscount: Number,
    validFrom: Date,
    validUntil: Date,
    usageLimit: Number,
    usedCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    category: String,
    isStudent: { type: Boolean, default: false },
    isFlashSale: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model('Coupon', couponSchema);
