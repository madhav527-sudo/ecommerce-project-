/** Offline catalog — used when API is down or slow */
const pic = (seed) => `https://picsum.photos/seed/madcart-${seed}/600/750`;

const mk = (id, name, brand, category, price, originalPrice, discountPercent, rating, reviewCount, seed, extra = {}) => ({
  _id: id,
  name,
  brand,
  category,
  price,
  originalPrice,
  discountPercent,
  rating,
  reviewCount,
  popularity: extra.popularity || 100,
  isFlashSale: extra.isFlashSale || false,
  description: `Premium ${category.toLowerCase()} from ${brand}. Shop Smart with MadCart.`,
  images: {
    main: pic(seed),
    side: pic(`${seed}-b`),
    back: pic(`${seed}-c`),
    gallery: [pic(seed), pic(`${seed}-b`), pic(`${seed}-c`)],
  },
});

export const LOCAL_PRODUCTS = [
  mk('sample-1', 'Classic Nike Running Shoes', 'Nike', 'Fashion', 3499, 4999, 30, 4.5, 892, 'nike-shoes', { isFlashSale: true }),
  mk('sample-2', 'Premium Zara Formal Shirt', 'Zara', 'Fashion', 1999, 2799, 28, 4.3, 456, 'zara-shirt'),
  mk('sample-3', 'Adidas Sports T-Shirt', 'Adidas', 'Fashion', 1299, 1799, 27, 4.6, 1203, 'adidas-tee'),
  mk('sample-4', 'Samsung Galaxy Buds Pro', 'Samsung', 'Electronics', 8999, 12999, 31, 4.7, 2341, 'galaxy-buds', { isFlashSale: true }),
  mk('sample-5', 'Sony WH-1000XM5 Headphones', 'Sony', 'Electronics', 24999, 29999, 17, 4.9, 567, 'sony-hp'),
  mk('sample-6', 'Boat Airdopes 131', 'Boat', 'Electronics', 999, 2990, 67, 4.2, 8900, 'boat-buds', { isFlashSale: true }),
  mk('sample-7', 'Apple iPhone 15', 'Apple', 'Mobiles', 79999, 89999, 11, 4.8, 3420, 'iphone-15'),
  mk('sample-8', 'Apple iPhone 15 Plus', 'Apple', 'Mobiles', 89999, 99999, 10, 4.7, 1890, 'iphone-15-plus'),
  mk('sample-9', 'iPhone Fast Charger 20W', 'Apple', 'Accessories', 1999, 2490, 20, 4.5, 2100, 'iphone-charger'),
  mk('sample-10', 'Dell Inspiron 15 Laptop', 'Dell', 'Laptops', 54999, 64999, 15, 4.4, 678, 'dell-laptop'),
  mk('sample-11', 'Organic Basmati Rice 5kg', 'Tata', 'Groceries', 599, 749, 20, 4.6, 3200, 'rice'),
  mk('sample-12', 'Lakme Face Cream', 'Lakme', 'Beauty', 449, 599, 25, 4.3, 1890, 'lakme'),
  mk('sample-13', 'IKEA Study Table', 'IKEA', 'Furniture', 4999, 6999, 29, 4.4, 234, 'ikea-desk'),
  mk('sample-14', 'Nike Football', 'Nike', 'Sports', 1499, 2199, 32, 4.5, 567, 'football'),
  mk('sample-15', 'The Alchemist - Paperback', 'HarperCollins', 'Books', 299, 399, 25, 4.9, 12000, 'book'),
  mk('sample-16', 'Levis Slim Fit Jeans', 'Levis', 'Fashion', 2799, 3999, 30, 4.4, 1567, 'levis'),
  mk('sample-17', 'JBL Flip 6 Speaker', 'JBL', 'Electronics', 8999, 11999, 25, 4.6, 2890, 'jbl', { isFlashSale: true }),
  mk('sample-18', 'MacBook Air M2', 'Apple', 'Laptops', 99999, 114900, 13, 4.9, 445, 'macbook'),
];

export function getLocalProduct(id) {
  return LOCAL_PRODUCTS.find((p) => p._id === id) || null;
}

export function getLocalProducts({ category, flashSale, limit = 24, page = 1, search } = {}) {
  let list = [...LOCAL_PRODUCTS];
  if (category) list = list.filter((p) => p.category === category);
  if (flashSale === 'true' || flashSale === true) list = list.filter((p) => p.isFlashSale);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }
  const total = list.length;
  const start = (page - 1) * limit;
  const products = list.slice(start, start + limit);
  return { products, page, pages: Math.ceil(total / limit) || 1, total };
}
