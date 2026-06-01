import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import { notifyOrderUpdate } from '../services/notificationService.js';

const GST_RATE = 0.18;
const SHIPPING_CHARGE = 49;
const FREE_SHIPPING_THRESHOLD = 499;

export const createOrder = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart?.items?.length) return res.status(400).json({ message: 'Cart is empty' });

  const activeItems = cart.items.filter((i) => !i.savedForLater);
  const orderItems = activeItems.map((i) => ({
    product: i.product._id,
    name: i.product.name,
    image: i.product.images?.main,
    price: i.product.price,
    qty: i.qty,
  }));

  let itemsPrice = orderItems.reduce((s, i) => s + i.price * i.qty, 0);
  const taxPrice = Math.round(itemsPrice * GST_RATE);
  const shippingPrice = itemsPrice >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress: req.body.shippingAddress,
    paymentMethod: req.body.paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
    couponCode: cart.couponCode,
    timeline: [{ status: 'ordered', note: 'Order placed successfully' }],
  });

  for (const item of activeItems) {
    await Product.findByIdAndUpdate(item.product._id, {
      $inc: { stock: -item.qty, popularity: 1 },
    });
  }

  cart.items = cart.items.filter((i) => i.savedForLater);
  cart.couponCode = undefined;
  await cart.save();

  const io = req.app.get('io');
  await notifyOrderUpdate(io, req.user._id, order);

  res.status(201).json(order);
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
};

export const getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('orderItems.product');
  if (!order) return res.status(404).json({ message: 'Order not found' });
  if (order.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Not authorized' });
  }
  res.json(order);
};

export const updateOrderStatus = async (req, res) => {
  const { status, timelineStatus, note } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });

  if (status) order.status = status;
  if (timelineStatus) {
    order.timeline.push({ status: timelineStatus, note });
    if (timelineStatus === 'delivered') {
      order.isDelivered = true;
      order.deliveredAt = new Date();
      order.status = 'delivered';
    }
  }
  await order.save();

  const io = req.app.get('io');
  await notifyOrderUpdate(io, order.user, order);
  res.json(order);
};

export const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
};
