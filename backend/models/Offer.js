import mongoose from 'mongoose';

const offerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    bannerImage: String,
    type: { type: String, enum: ['festival', 'flash', 'student', 'referral', 'general'] },
    discountPercent: Number,
    categories: [String],
    validFrom: Date,
    validUntil: Date,
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model('Offer', offerSchema);
