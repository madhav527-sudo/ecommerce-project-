import Product from '../models/Product.js';
import User from '../models/User.js';
import { trieSearch } from '../services/pythonService.js';
import { isDbReady, getSampleProducts } from '../services/sampleStore.js';

export const search = async (req, res) => {
  const q = (req.query.q || req.body.query || '').trim();
  if (!q) return res.json({ suggestions: [], products: [] });

  const trieResult = await trieSearch(q, 15);
  const corrected = trieResult.corrected || q;

  if (!isDbReady()) {
    const { products } = getSampleProducts({ search: corrected, limit: 24 });
    return res.json({
      query: q,
      corrected,
      suggestions: trieResult.suggestions || [],
      products,
    });
  }

  const products = await Product.find({
    $or: [
      { name: new RegExp(corrected, 'i') },
      { brand: new RegExp(corrected, 'i') },
      { tags: new RegExp(corrected, 'i') },
    ],
  })
    .limit(24)
    .lean();

  if (req.user) {
    await User.findByIdAndUpdate(req.user._id, {
      $push: { searchHistory: { $each: [{ query: q }], $slice: -20 } },
    });
  }

  res.json({ query: q, corrected, suggestions: trieResult.suggestions || [], products });
};
