import mongoose from 'mongoose';

const deliveryPartnerSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    isOnline: { type: Boolean, default: false },
    vehicleType: String,
    currentOrders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
    completedDeliveries: { type: Number, default: 0 },
    dailyEarnings: { type: Number, default: 0 },
    monthlyEarnings: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    deliveryHistory: [
      {
        order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
        earned: Number,
        completedAt: Date,
      },
    ],
    rating: { type: Number, default: 5 },
  },
  { timestamps: true }
);

export default mongoose.model('DeliveryPartner', deliveryPartnerSchema);
