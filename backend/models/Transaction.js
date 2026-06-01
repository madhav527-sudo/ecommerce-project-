import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    amount: Number,
    currency: { type: String, default: 'INR' },
    method: String,
    razorpayOrderId: String,
    razorpayPaymentId: String,
    status: { type: String, enum: ['pending', 'success', 'failed'], default: 'pending' },
  },
  { timestamps: true }
);

export default mongoose.model('Transaction', transactionSchema);
