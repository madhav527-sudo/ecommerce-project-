import Category from '../models/Category.js';
import { isDbReady, getSampleCategories } from '../services/sampleStore.js';

export const getCategories = async (req, res) => {
  if (!isDbReady()) return res.json(getSampleCategories());
  const categories = await Category.find().sort({ name: 1 });
  res.json(categories);
};

export const createCategory = async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json(category);
};
