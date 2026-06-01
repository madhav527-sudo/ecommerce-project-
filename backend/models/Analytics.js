import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema(
  {
    date: { type: Date, required: true },
    revenue: { type: Number, default: 0 },
    orders: { type: Number, default: 0 },
    newUsers: { type: Number, default: 0 },
    topProducts: [{ productId: mongoose.Schema.Types.ObjectId, sales: Number }],
    categorySales: mongoose.Schema.Types.Mixed,
  },
  { timestamps: true }
);

export default mongoose.model('Analytics', analyticsSchema);
