import DeliveryPartner from '../models/DeliveryPartner.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

export const registerPartner = async (req, res) => {
  const user = await User.findById(req.user._id);
  user.role = 'delivery';
  await user.save();

  let partner = await DeliveryPartner.findOne({ user: req.user._id });
  if (!partner) {
    partner = await DeliveryPartner.create({ user: req.user._id, vehicleType: req.body.vehicleType });
  }
  res.json(partner);
};

export const getPartnerDashboard = async (req, res) => {
  const partner = await DeliveryPartner.findOne({ user: req.user._id }).populate('currentOrders');
  if (!partner) return res.status(404).json({ message: 'Not a delivery partner' });
  res.json(partner);
};

export const toggleOnline = async (req, res) => {
  const partner = await DeliveryPartner.findOne({ user: req.user._id });
  partner.isOnline = req.body.isOnline;
  await partner.save();
  res.json(partner);
};

export const getAvailableOrders = async (req, res) => {
  const orders = await Order.find({
    status: { $in: ['processing', 'shipped'] },
    deliveryPartner: { $exists: false },
  }).populate('user', 'name phone');
  res.json(orders);
};

export const acceptOrder = async (req, res) => {
  const partner = await DeliveryPartner.findOne({ user: req.user._id });
  const order = await Order.findById(req.params.orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });

  order.deliveryPartner = partner._id;
  order.timeline.push({ status: 'out_for_delivery', note: 'Delivery partner assigned' });
  partner.currentOrders.push(order._id);
  await order.save();
  await partner.save();
  res.json(order);
};

export const completeDelivery = async (req, res) => {
  const partner = await DeliveryPartner.findOne({ user: req.user._id });
  const order = await Order.findById(req.params.orderId);
  const earning = 50;

  order.isDelivered = true;
  order.deliveredAt = new Date();
  order.status = 'delivered';
  order.timeline.push({ status: 'delivered', note: 'Delivered successfully' });

  partner.currentOrders = partner.currentOrders.filter((id) => id.toString() !== order._id.toString());
  partner.completedDeliveries += 1;
  partner.dailyEarnings += earning;
  partner.monthlyEarnings += earning;
  partner.totalEarnings += earning;
  partner.deliveryHistory.push({ order: order._id, earned: earning, completedAt: new Date() });

  await order.save();
  await partner.save();
  res.json({ order, partner });
};
