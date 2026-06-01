import Review from '../models/Review.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

export const getProductReviews = async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'name avatar')
    .sort({ createdAt: -1 });
  res.json(reviews);
};

export const createReview = async (req, res) => {
  const { productId, rating, title, comment, photos, orderId } = req.body;

  const existing = await Review.findOne({ user: req.user._id, product: productId });
  if (existing) return res.status(400).json({ message: 'Already reviewed' });

  let verifiedPurchase = false;
  if (orderId) {
    const order = await Order.findOne({ _id: orderId, user: req.user._id, isDelivered: true });
    verifiedPurchase = !!order;
  }

  const review = await Review.create({
    user: req.user._id,
    product: productId,
    order: orderId,
    rating,
    title,
    comment,
    photos: photos || [],
    verifiedPurchase,
  });

  const reviews = await Review.find({ product: productId });
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  await Product.findByIdAndUpdate(productId, { rating: avg, reviewCount: reviews.length });

  res.status(201).json(review);
};

export const likeReview = async (req, res) => {
  const review = await Review.findById(req.params.id);
  const uid = req.user._id.toString();
  if (review.likes.includes(uid)) {
    review.likes = review.likes.filter((l) => l.toString() !== uid);
  } else {
    review.likes.push(req.user._id);
  }
  await review.save();
  res.json(review);
};
