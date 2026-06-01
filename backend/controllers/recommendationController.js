import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import { getRecommendations } from '../services/pythonService.js';
import { isDbReady, getSampleProducts } from '../services/sampleStore.js';

export const getRecommended = async (req, res) => {
  if (!isDbReady()) {
    const { products } = getSampleProducts({ limit: 12, sort: 'popularity' });
    return res.json({ title: 'Recommended For You', products });
  }

  let productIds = [];
  let interests = [];

  if (req.user) {
    const user = await User.findById(req.user._id);
    interests = user.interests || [];
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(5);
    productIds = orders.flatMap((o) => o.orderItems.map((i) => i.product.toString()));
  }

  const result = await getRecommendations(req.user?._id?.toString() || 'guest', productIds, interests);
  const ids = result.product_ids || [];

  let products;
  if (ids.length) {
    products = await Product.find({ _id: { $in: ids } }).limit(12);
  } else {
    products = await Product.find().sort({ popularity: -1, rating: -1 }).limit(12);
  }

  if (!products?.length) {
    const { products: sample } = getSampleProducts({ limit: 12, sort: 'popularity' });
    return res.json({ title: 'Recommended For You', products: sample });
  }

  res.json({ title: 'Recommended For You', products });
};
