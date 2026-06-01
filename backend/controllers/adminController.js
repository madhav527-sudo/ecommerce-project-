import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Coupon from '../models/Coupon.js';
import Offer from '../models/Offer.js';
import Analytics from '../models/Analytics.js';

export const getDashboard = async (req, res) => {
  const [users, products, orders, revenue] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([{ $match: { isPaid: true } }, { $group: { _id: null, total: { $sum: '$totalPrice' } } }]),
  ]);

  const recentOrders = await Order.find().populate('user', 'name email').sort({ createdAt: -1 }).limit(10);
  const salesByMonth = await Order.aggregate([
    { $match: { isPaid: true } },
    {
      $group: {
        _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
        revenue: { $sum: '$totalPrice' },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  res.json({
    stats: {
      users,
      products,
      orders,
      revenue: revenue[0]?.total || 0,
    },
    recentOrders,
    salesByMonth,
  });
};

export const getCustomers = async (req, res) => {
  const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
  res.json(users);
};

export const manageCoupons = async (req, res) => {
  if (req.method === 'GET' || !req.body.code) {
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    return res.json(coupons);
  }
  const coupon = await Coupon.create(req.body);
  res.status(201).json(coupon);
};

export const manageOffers = async (req, res) => {
  if (req.method === 'GET' || !req.body.title) {
    const offers = await Offer.find().sort({ createdAt: -1 });
    return res.json(offers);
  }
  const offer = await Offer.create(req.body);
  res.status(201).json(offer);
};

export const getAnalytics = async (req, res) => {
  const analytics = await Analytics.find().sort({ date: -1 }).limit(30);
  res.json(analytics);
};
