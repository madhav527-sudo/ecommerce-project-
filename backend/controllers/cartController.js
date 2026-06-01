import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Coupon from '../models/Coupon.js';

const GST_RATE = 0.18;
const FREE_SHIPPING_THRESHOLD = 499;
const SHIPPING_CHARGE = 49;

const calcTotals = async (items, couponCode) => {
  let itemsPrice = 0;
  const populated = [];

  for (const item of items.filter((i) => !i.savedForLater)) {
    const product = await Product.findById(item.product);
    if (!product) continue;
    itemsPrice += product.price * item.qty;
    populated.push({ ...item.toObject(), product });
  }

  let discountPrice = 0;
  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), isActive: true });
    if (coupon) {
      if (coupon.discountType === 'percent') {
        discountPrice = (itemsPrice * coupon.discountValue) / 100;
        if (coupon.maxDiscount) discountPrice = Math.min(discountPrice, coupon.maxDiscount);
      } else {
        discountPrice = coupon.discountValue;
      }
    }
  }

  const afterDiscount = Math.max(0, itemsPrice - discountPrice);
  const taxPrice = Math.round(afterDiscount * GST_RATE);
  const shippingPrice = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_CHARGE;
  const totalPrice = afterDiscount + taxPrice + shippingPrice;

  return { items: populated, itemsPrice, discountPrice, taxPrice, shippingPrice, totalPrice };
};

export const getCart = async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
  const totals = await calcTotals(cart.items, cart.couponCode);
  res.json({ cart, ...totals });
};

export const addToCart = async (req, res) => {
  const { productId, qty = 1 } = req.body;
  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  const idx = cart.items.findIndex((i) => i.product.toString() === productId && !i.savedForLater);
  if (idx > -1) cart.items[idx].qty += qty;
  else cart.items.push({ product: productId, qty });

  await cart.save();
  const totals = await calcTotals(cart.items, cart.couponCode);
  res.json({ cart, ...totals });
};

export const updateCartItem = async (req, res) => {
  const { productId, qty, savedForLater } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  const item = cart.items.find((i) => i.product.toString() === productId);
  if (!item) return res.status(404).json({ message: 'Item not in cart' });

  if (qty !== undefined) item.qty = Math.max(1, qty);
  if (savedForLater !== undefined) item.savedForLater = savedForLater;
  await cart.save();

  const totals = await calcTotals(cart.items, cart.couponCode);
  res.json({ cart, ...totals });
};

export const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
  await cart.save();
  const totals = await calcTotals(cart.items, cart.couponCode);
  res.json({ cart, ...totals });
};

export const applyCoupon = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  cart.couponCode = req.body.code;
  await cart.save();
  const totals = await calcTotals(cart.items, cart.couponCode);
  res.json({ cart, ...totals });
};
