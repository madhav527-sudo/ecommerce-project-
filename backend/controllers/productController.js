import mongoose from 'mongoose';
import Product from '../models/Product.js';
import { sortProducts } from '../services/pythonService.js';
import { isDbReady, getSampleProducts, getSampleProductById } from '../services/sampleStore.js';

const useSample = (id) => !isDbReady() || !mongoose.Types.ObjectId.isValid(id);

export const getProducts = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;

  if (!isDbReady()) {
    return res.json(getSampleProducts({ ...req.query, page, limit }));
  }

  const skip = (page - 1) * limit;
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.brand) filter.brand = new RegExp(req.query.brand, 'i');
  if (req.query.minPrice) filter.price = { ...filter.price, $gte: Number(req.query.minPrice) };
  if (req.query.maxPrice) filter.price = { ...filter.price, $lte: Number(req.query.maxPrice) };
  if (req.query.search) filter.$text = { $search: req.query.search };
  if (req.query.flashSale === 'true') filter.isFlashSale = true;
  if (req.query.student === 'true') filter.studentDiscount = true;

  let sort = { createdAt: -1 };
  const sortBy = req.query.sort;
  if (sortBy === 'price_asc') sort = { price: 1 };
  else if (sortBy === 'price_desc') sort = { price: -1 };
  else if (sortBy === 'rating') sort = { rating: -1 };
  else if (sortBy === 'popularity') sort = { popularity: -1 };
  else if (sortBy === 'newest') sort = { createdAt: -1 };

  let products = await Product.find(filter).sort(sort).skip(skip).limit(limit).lean();
  let total = await Product.countDocuments(filter);

  if (total === 0) {
    return res.json(getSampleProducts({ ...req.query, page, limit }));
  }

  if (['price_low', 'price_high', 'popularity', 'ratings', 'newest'].includes(sortBy)) {
    const mapped = sortBy === 'price_low' ? 'price_asc' : sortBy === 'price_high' ? 'price_desc' : sortBy;
    products = await sortProducts(products, mapped);
  }

  res.json({ products, page, pages: Math.ceil(total / limit), total });
};

export const getProductById = async (req, res) => {
  if (useSample(req.params.id)) {
    const product = getSampleProductById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    return res.json(product);
  }

  const product = await Product.findById(req.params.id);
  if (!product) {
    const sample = getSampleProductById(req.params.id);
    if (sample) return res.json(sample);
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
};

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product removed' });
};
