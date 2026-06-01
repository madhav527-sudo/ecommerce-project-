import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: String,
  image: String,
  price: Number,
  qty: { type: Number, required: true },
});

const timelineSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ['ordered', 'packed', 'shipped', 'out_for_delivery', 'delivered'],
  },
  at: { type: Date, default: Date.now },
  note: String,
});

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    orderItems: [orderItemSchema],
    shippingAddress: {
      fullName: String,
      phone: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
    },
    paymentMethod: {
      type: String,
      enum: ['upi', 'razorpay', 'card', 'netbanking', 'cod'],
      required: true,
    },
    paymentResult: {
      id: String,
      status: String,
      razorpayOrderId: String,
      razorpayPaymentId: String,
    },
    itemsPrice: Number,
    taxPrice: Number,
    shippingPrice: Number,
    discountPrice: { type: Number, default: 0 },
    totalPrice: Number,
    couponCode: String,
    isPaid: { type: Boolean, default: false },
    paidAt: Date,
    isDelivered: { type: Boolean, default: false },
    deliveredAt: Date,
    status: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    timeline: [timelineSchema],
    deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: 'DeliveryPartner' },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
