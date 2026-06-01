import mongoose from 'mongoose';

/** Reliable product images via Picsum (always loads) */
const img = (seed) => `https://picsum.photos/seed/madcart-${seed}/600/750`;

const SAMPLE_PRODUCTS = [
  { _id: 'sample-1', name: 'Classic Nike Running Shoes', brand: 'Nike', category: 'Fashion', price: 3499, originalPrice: 4999, discountPercent: 30, rating: 4.5, reviewCount: 892, popularity: 120, isFlashSale: true, images: { main: img('1542291026-7eec264c27ff'), side: img('1460353589951-992eb4dee0ae'), back: img('1521572163474-6864f9cf17ab'), gallery: [] } },
  { _id: 'sample-2', name: 'Premium Zara Formal Shirt', brand: 'Zara', category: 'Fashion', price: 1999, originalPrice: 2799, discountPercent: 28, rating: 4.3, reviewCount: 456, popularity: 90, images: { main: img('1490481651871-ab68de25d43d'), side: img('1434389677669-e08b4cac3105'), back: img('1521572163474-6864f9cf17ab'), gallery: [] } },
  { _id: 'sample-3', name: 'Adidas Sports T-Shirt', brand: 'Adidas', category: 'Fashion', price: 1299, originalPrice: 1799, discountPercent: 27, rating: 4.6, reviewCount: 1203, popularity: 150, images: { main: img('1521572163474-6864f9cf17ab'), side: img('1434389677669-e08b4cac3105'), back: img('1490481651871-ab68de25d43d'), gallery: [] } },
  { _id: 'sample-4', name: 'Samsung Galaxy Buds Pro', brand: 'Samsung', category: 'Electronics', price: 8999, originalPrice: 12999, discountPercent: 31, rating: 4.7, reviewCount: 2341, popularity: 200, isFlashSale: true, images: { main: img('1498049794561-7780e7231661'), side: img('1526170375885-4d8ecf77b309'), back: img('1550009158-9ebf69173e03'), gallery: [] } },
  { _id: 'sample-5', name: 'Sony WH-1000XM5 Headphones', brand: 'Sony', category: 'Electronics', price: 24999, originalPrice: 29999, discountPercent: 17, rating: 4.9, reviewCount: 567, popularity: 180, images: { main: img('1526170375885-4d8ecf77b309'), side: img('1498049794561-7780e7231661'), back: img('1550009158-9ebf69173e03'), gallery: [] } },
  { _id: 'sample-6', name: 'Boat Airdopes 131', brand: 'Boat', category: 'Electronics', price: 999, originalPrice: 2990, discountPercent: 67, rating: 4.2, reviewCount: 8900, popularity: 300, isFlashSale: true, images: { main: img('1550009158-9ebf69173e03'), side: img('1498049794561-7780e7231661'), back: img('1526170375885-4d8ecf77b309'), gallery: [] } },
  { _id: 'sample-7', name: 'Apple iPhone 15', brand: 'Apple', category: 'Mobiles', price: 79999, originalPrice: 89999, discountPercent: 11, rating: 4.8, reviewCount: 3420, popularity: 250, images: { main: img('1511707171634-7766afffdf16'), side: img('1592899677977-9bc257f6bb48'), back: img('1565849905171-b3c41cab8a23'), gallery: [] } },
  { _id: 'sample-8', name: 'Apple iPhone 15 Plus', brand: 'Apple', category: 'Mobiles', price: 89999, originalPrice: 99999, discountPercent: 10, rating: 4.7, reviewCount: 1890, popularity: 220, images: { main: img('1592899677977-9bc257f6bb48'), side: img('1511707171634-7766afffdf16'), back: img('1565849905171-b3c41cab8a23'), gallery: [] } },
  { _id: 'sample-9', name: 'iPhone Fast Charger 20W', brand: 'Apple', category: 'Accessories', price: 1999, originalPrice: 2490, discountPercent: 20, rating: 4.5, reviewCount: 2100, popularity: 140, images: { main: img('1565849905171-b3c41cab8a23'), side: img('1511707171634-7766afffdf16'), back: img('1592899677977-9bc257f6bb48'), gallery: [] } },
  { _id: 'sample-10', name: 'iPhone 15 Silicone Cover', brand: 'Apple', category: 'Accessories', price: 1499, originalPrice: 1990, discountPercent: 25, rating: 4.4, reviewCount: 980, popularity: 110, images: { main: img('1523275335684-37898b6baf30'), side: img('1572635196237-14b492f09f38'), back: img('1511707171634-7766afffdf16'), gallery: [] } },
  { _id: 'sample-11', name: 'Dell Inspiron 15 Laptop', brand: 'Dell', category: 'Laptops', price: 54999, originalPrice: 64999, discountPercent: 15, rating: 4.4, reviewCount: 678, popularity: 95, images: { main: img('1496181133206-80ce9b88a853'), side: img('1588873502273-93d5856a84b5'), back: img('1525547719571-a2d4ac4a6ef7'), gallery: [] } },
  { _id: 'sample-12', name: 'MacBook Air M2', brand: 'Apple', category: 'Laptops', price: 99999, originalPrice: 114900, discountPercent: 13, rating: 4.9, reviewCount: 445, popularity: 170, images: { main: img('1588873502273-93d5856a84b5'), side: img('1496181133206-80ce9b88a853'), back: img('1525547719571-a2d4ac4a6ef7'), gallery: [] } },
  { _id: 'sample-13', name: 'Organic Basmati Rice 5kg', brand: 'Tata', category: 'Groceries', price: 599, originalPrice: 749, discountPercent: 20, rating: 4.6, reviewCount: 3200, popularity: 80, images: { main: img('1542838132-92c53300491e'), side: img('1610837929754-652d2a40f685'), back: img('1606787366858-02c3e645a43a'), gallery: [] } },
  { _id: 'sample-14', name: 'Amul Butter 500g', brand: 'Amul', category: 'Groceries', price: 285, originalPrice: 310, discountPercent: 8, rating: 4.8, reviewCount: 5600, popularity: 100, images: { main: img('1610837929754-652d2a40f685'), side: img('1542838132-92c53300491e'), back: img('1606787366858-02c3e645a43a'), gallery: [] } },
  { _id: 'sample-15', name: 'Lakme Face Cream', brand: 'Lakme', category: 'Beauty', price: 449, originalPrice: 599, discountPercent: 25, rating: 4.3, reviewCount: 1890, popularity: 70, images: { main: img('1596462502278-27bfd4033486'), side: img('1571781926291-c477ebfd024b'), back: img('1522335781069-8b1b0b7f1f1f'), gallery: [] } },
  { _id: 'sample-16', name: 'Maybelline Lipstick Set', brand: 'Maybelline', category: 'Beauty', price: 699, originalPrice: 999, discountPercent: 30, rating: 4.5, reviewCount: 2340, popularity: 85, isFlashSale: true, images: { main: img('1571781926291-c477ebfd024b'), side: img('1596462502278-27bfd4033486'), back: img('1522335781069-8b1b0b7f1f1f'), gallery: [] } },
  { _id: 'sample-17', name: 'IKEA Study Table', brand: 'IKEA', category: 'Furniture', price: 4999, originalPrice: 6999, discountPercent: 29, rating: 4.4, reviewCount: 234, popularity: 60, images: { main: img('1555041469-a586c61e9bc7'), side: img('1493663284031-b7e3aefcae83'), back: img('1586023493455-27b48c3e9560'), gallery: [] } },
  { _id: 'sample-18', name: 'Wakefit Memory Foam Mattress', brand: 'Wakefit', category: 'Furniture', price: 8999, originalPrice: 12999, discountPercent: 31, rating: 4.6, reviewCount: 890, popularity: 75, images: { main: img('1493663284031-b7e3aefcae83'), side: img('1555041469-a586c61e9bc7'), back: img('1586023493455-27b48c3e9560'), gallery: [] } },
  { _id: 'sample-19', name: 'Nike Football', brand: 'Nike', category: 'Sports', price: 1499, originalPrice: 2199, discountPercent: 32, rating: 4.5, reviewCount: 567, popularity: 55, images: { main: img('1461896836934-ffe607ba8211'), side: img('1517649763962-0c62306601b7'), back: img('1571019614242-c5c5dee9f50e'), gallery: [] } },
  { _id: 'sample-20', name: 'The Alchemist - Paperback', brand: 'HarperCollins', category: 'Books', price: 299, originalPrice: 399, discountPercent: 25, rating: 4.9, reviewCount: 12000, popularity: 200, images: { main: img('1544947950-fa07a98d237f'), side: img('1512820790819-81a10b0d0e90'), back: img('1495446815901-a7297e633e8d'), gallery: [] } },
  { _id: 'sample-21', name: 'Lego City Police Set', brand: 'Lego', category: 'Toys', price: 2499, originalPrice: 3499, discountPercent: 29, rating: 4.7, reviewCount: 445, popularity: 65, images: { main: img('1558068815-7c7b9f7e9f3e'), side: img('1566576912321-d58ddd7a6988'), back: img('1515488042361-ee00e0ddd4b4'), gallery: [] } },
  { _id: 'sample-22', name: 'Fossil Gen 6 Smartwatch', brand: 'Fossil', category: 'Accessories', price: 14999, originalPrice: 19995, discountPercent: 25, rating: 4.3, reviewCount: 321, popularity: 88, images: { main: img('1523275335684-37898b6baf30'), side: img('1572635196237-14b492f09f38'), back: img('1526170375885-4d8ecf77b309'), gallery: [] } },
  { _id: 'sample-23', name: 'Levis Slim Fit Jeans', brand: 'Levis', category: 'Fashion', price: 2799, originalPrice: 3999, discountPercent: 30, rating: 4.4, reviewCount: 1567, popularity: 130, images: { main: img('1434389677669-e08b4cac3105'), side: img('1490481651871-ab68de25d43d'), back: img('1521572163474-6864f9cf17ab'), gallery: [] } },
  { _id: 'sample-24', name: 'JBL Flip 6 Speaker', brand: 'JBL', category: 'Electronics', price: 8999, originalPrice: 11999, discountPercent: 25, rating: 4.6, reviewCount: 2890, popularity: 160, isFlashSale: true, images: { main: img('1608043152269-423dbba4e7e1'), side: img('1498049794561-7780e7231661'), back: img('1526170375885-4d8ecf77b309'), gallery: [] } },
];

SAMPLE_PRODUCTS.forEach((p) => {
  p.description = `Premium ${p.category.toLowerCase()} from ${p.brand}. Shop Smart with MadCart.`;
  p.tags = [p.brand.toLowerCase(), p.category.toLowerCase()];
  p.stock = 50;
  p.images.gallery = [p.images.main, p.images.side, p.images.back];
});

export const isDbReady = () => mongoose.connection.readyState === 1;

export const getSampleProducts = (query = {}) => {
  let list = [...SAMPLE_PRODUCTS];
  const { category, flashSale, search, sort, page = 1, limit = 20 } = query;

  if (category) list = list.filter((p) => p.category === category);
  if (flashSale === 'true') list = list.filter((p) => p.isFlashSale);
  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
  else if (sort === 'popularity') list.sort((a, b) => b.popularity - a.popularity);

  const total = list.length;
  const skip = (Number(page) - 1) * Number(limit);
  const products = list.slice(skip, skip + Number(limit));

  return { products, page: Number(page), pages: Math.ceil(total / limit) || 1, total };
};

export const getSampleProductById = (id) => SAMPLE_PRODUCTS.find((p) => p._id === id) || null;

export const getSampleCategories = () => {
  const cats = [...new Set(SAMPLE_PRODUCTS.map((p) => p.category))];
  return cats.map((name) => ({
    _id: `cat-${name}`,
    name,
    slug: name.toLowerCase(),
    image: SAMPLE_PRODUCTS.find((p) => p.category === name)?.images?.main,
    description: `Shop ${name} on MadCart`,
  }));
};

export { SAMPLE_PRODUCTS };
