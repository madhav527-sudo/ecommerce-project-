import Razorpay from 'razorpay';
import crypto from 'crypto';
import Order from '../models/Order.js';
import Transaction from '../models/Transaction.js';

const getRazorpay = () => {
  if (!process.env.RAZORPAY_KEY_ID) return null;
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
};

export const createRazorpayOrder = async (req, res) => {
  const order = await Order.findById(req.body.orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });

  const razorpay = getRazorpay();
  if (!razorpay) {
    return res.json({
      mock: true,
      orderId: order._id,
      amount: order.totalPrice * 100,
      message: 'Configure RAZORPAY_KEY_ID for live payments',
    });
  }

  const rzpOrder = await razorpay.orders.create({
    amount: Math.round(order.totalPrice * 100),
    currency: 'INR',
    receipt: `madcart_${order._id}`,
  });

  await Transaction.create({
    user: req.user._id,
    order: order._id,
    amount: order.totalPrice,
    method: 'razorpay',
    razorpayOrderId: rzpOrder.id,
    status: 'pending',
  });

  res.json({ orderId: rzpOrder.id, amount: rzpOrder.amount, currency: rzpOrder.currency, key: process.env.RAZORPAY_KEY_ID });
};

export const verifyRazorpayPayment = async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

  const body = razorpay_order_id + '|' + razorpay_payment_id;
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  if (expected !== razorpay_signature && process.env.RAZORPAY_KEY_SECRET) {
    return res.status(400).json({ message: 'Invalid payment signature' });
  }

  const order = await Order.findById(orderId);
  order.isPaid = true;
  order.paidAt = new Date();
  order.paymentResult = {
    id: razorpay_payment_id,
    status: 'captured',
    razorpayOrderId: razorpay_order_id,
    razorpayPaymentId: razorpay_payment_id,
  };
  order.status = 'processing';
  await order.save();

  await Transaction.findOneAndUpdate(
    { razorpayOrderId: razorpay_order_id },
    { status: 'success', razorpayPaymentId: razorpay_payment_id }
  );

  res.json({ message: 'Payment successful', order });
};

export const markCodPaid = async (req, res) => {
  const order = await Order.findById(req.params.orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  order.paymentMethod = 'cod';
  order.status = 'processing';
  await order.save();
  res.json(order);
};
