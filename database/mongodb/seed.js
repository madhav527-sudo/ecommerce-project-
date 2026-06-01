import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { writeFileSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '../../backend/.env') });

const brands = {
  Fashion: ['Nike', 'Adidas', 'Zara', 'H&M', 'Levis', 'Puma', 'Allen Solly', 'FabIndia'],
  Electronics: ['Samsung', 'Sony', 'LG', 'Boat', 'JBL', 'Philips', 'Canon', 'Dell'],
  Mobiles: ['Apple', 'Samsung', 'OnePlus', 'Xiaomi', 'Realme', 'Vivo', 'Oppo', 'Nothing'],
  Laptops: ['Apple', 'Dell', 'HP', 'Lenovo', 'Asus', 'Acer', 'MSI', 'Microsoft'],
  Groceries: ['Tata', 'Amul', 'Britannia', 'Nestle', 'MDH', 'Fortune', 'Organic India', 'Patanjali'],
  Beauty: ['Lakme', 'Maybelline', 'Loreal', 'Nivea', 'Mamaearth', 'Plum', 'Forest Essentials', 'MAC'],
  Furniture: ['IKEA', 'Urban Ladder', 'Wakefit', 'Nilkamal', 'Godrej', 'Pepperfry', 'Durian', 'Sleepwell'],
  Sports: ['Nike', 'Adidas', 'Yonex', 'Cosco', 'Nivia', 'Reebok', 'Puma', 'Decathlon'],
  Books: ['Penguin', 'HarperCollins', 'Rupa', 'Westland', 'Aleph', 'Pan Macmillan'],
  Toys: ['Lego', 'Hot Wheels', 'Barbie', 'Fisher Price', 'Hasbro', 'Funskool'],
  Accessories: ['Fossil', 'Titan', 'Ray-Ban', 'Boat', 'Noise', 'Portronics'],
};

const unsplash = (id, w = 600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

const imageSets = {
  Fashion: ['1521572163474-6864f9cf17ab', '1434389677669-e08b4cac3105', '1490481651871-ab68de25d43d'],
  Electronics: ['1498049794561-7780e7231661', '1526170375885-4d8ecf77b309', '1550009158-9ebf69173e03'],
  Mobiles: ['1511707171634-7766afffdf16', '1592899677977-9bc257f6bb48', '1565849905171-b3c41cab8a23'],
  Laptops: ['1496181133206-80ce9b88a853', '1588873502273-93d5856a84b5', '1525547719571-a2d4ac4a6ef7'],
  Groceries: ['1542838132-92c53300491e', '1610837929754-652d2a40f685', '1606787366858-02c3e645a43a'],
  Beauty: ['1596462502278-27bfd4033486', '1522335781069-8b1b0b7f1f1f', '1571781926291-c477ebfd024b'],
  Furniture: ['1555041469-a586c61e9bc7', '1493663284031-b7e3aefcae83', '1586023493455-27b48c3e9560'],
  Sports: ['1461896836934-ffe607ba8211', '1517649763962-0c62306601b7', '1571019614242-c5c5dee9f50e'],
  Books: ['1544947950-fa07a98d237f', '1512820790819-81a10b0d0e90', '1495446815901-a7297e633e8d'],
  Toys: ['1558068815-7c7b9f7e9f3e', '1566576912321-d58ddd7a6988', '1515488042361-ee00e0ddd4b4'],
  Accessories: ['1523275335684-37898b6baf30', '1526170375885-4d8ecf77b309', '1572635196237-14b492f09f38'],
};

function makeProduct(category, index, namePrefix) {
  const brandList = brands[category] || ['MadCart'];
  const brand = brandList[index % brandList.length];
  const imgs = imageSets[category] || imageSets.Fashion;
  const base = unsplash(imgs[index % imgs.length]);
  const price = Math.floor(Math.random() * 8000) + 299;
  const discount = Math.floor(Math.random() * 40) + 10;
  const originalPrice = Math.round(price / (1 - discount / 100));

  return {
    name: `${namePrefix} ${brand} ${category} ${index + 1}`,
    brand,
    category,
    description: `Premium ${category.toLowerCase()} from ${brand}. Shop Smart with MadCart.`,
    images: {
      main: base,
      side: unsplash(imgs[(index + 1) % imgs.length]),
      back: unsplash(imgs[(index + 2) % imgs.length]),
      gallery: [base, unsplash(imgs[(index + 1) % imgs.length]), unsplash(imgs[(index + 2) % imgs.length])],
    },
    price,
    originalPrice,
    discountPercent: discount,
    rating: +(3.5 + Math.random() * 1.5).toFixed(1),
    reviewCount: Math.floor(Math.random() * 2000) + 50,
    stock: Math.floor(Math.random() * 100) + 10,
    popularity: Math.floor(Math.random() * 500),
    tags: [namePrefix.toLowerCase(), brand.toLowerCase(), category.toLowerCase()],
    isNew: Math.random() > 0.7,
    isFlashSale: Math.random() > 0.85,
    studentDiscount: category === 'Fashion' || category === 'Electronics' ? Math.random() > 0.6 : false,
  };
}

const counts = {
  Fashion: 50,
  Electronics: 30,
  Groceries: 20,
  Beauty: 20,
  Furniture: 20,
};

const prefixes = {
  Fashion: ['Classic', 'Premium', 'Urban', 'Casual', 'Formal'],
  Electronics: ['Smart', 'Wireless', 'Pro', 'Ultra', 'Mini'],
  Groceries: ['Organic', 'Fresh', 'Daily', 'Natural', 'Pure'],
  Beauty: ['Glow', 'Radiant', 'Pure', 'Velvet', 'Silk'],
  Furniture: ['Modern', 'Comfort', 'Elegant', 'Compact', 'Luxury'],
};

async function seed() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/madcart';
  await mongoose.connect(uri);
  console.log('Connected for seeding...');

  const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    isVerified: Boolean,
  });
  const productSchema = new mongoose.Schema({}, { strict: false });
  const categorySchema = new mongoose.Schema({ name: String, slug: String, image: String, description: String });
  const couponSchema = new mongoose.Schema({}, { strict: false });

  const User = mongoose.models.User || mongoose.model('User', userSchema);
  const Product = mongoose.models.Product || mongoose.model('Product', productSchema);
  const Category = mongoose.models.Category || mongoose.model('Category', categorySchema);
  const Coupon = mongoose.models.Coupon || mongoose.model('Coupon', couponSchema);

  await Product.deleteMany({});
  await Category.deleteMany({});
  await User.deleteMany({ email: { $in: ['admin@madcart.com', 'demo@madcart.com'] } });

  const categories = [
    'Fashion', 'Electronics', 'Mobiles', 'Laptops', 'Groceries', 'Beauty',
    'Furniture', 'Sports', 'Books', 'Toys', 'Accessories',
  ];

  for (const name of categories) {
    await Category.create({
      name,
      slug: name.toLowerCase(),
      image: unsplash(imageSets[name]?.[0] || imageSets.Fashion[0]),
      description: `Shop ${name} on MadCart`,
    });
  }

  const products = [];
  for (const [cat, count] of Object.entries(counts)) {
    const prefixList = prefixes[cat] || ['Item'];
    for (let i = 0; i < count; i++) {
      products.push(makeProduct(cat, i, prefixList[i % prefixList.length]));
    }
  }

  // Extra categories with smaller sets
  for (const cat of ['Mobiles', 'Laptops', 'Sports', 'Books', 'Toys', 'Accessories']) {
    const prefixList = prefixes[cat] || ['Item'];
    for (let i = 0; i < 10; i++) {
      products.push(makeProduct(cat, i, prefixList[i % prefixList.length]));
    }
  }

  await Product.insertMany(products);
  console.log(`Inserted ${products.length} products`);

  const hashedAdmin = await bcrypt.hash('Admin@123', 12);
  const hashedDemo = await bcrypt.hash('Demo@123', 12);
  await User.create([
    { name: 'Admin', email: 'admin@madcart.com', password: hashedAdmin, role: 'admin', isVerified: true },
    { name: 'Demo User', email: 'demo@madcart.com', password: hashedDemo, role: 'user', isVerified: true },
  ]);

  await Coupon.insertMany([
    { code: 'MAD10', description: '10% off', discountType: 'percent', discountValue: 10, minOrder: 499, isActive: true },
    { code: 'STUDENT20', description: 'Student 20% off', discountType: 'percent', discountValue: 20, minOrder: 999, isStudent: true, isActive: true },
    { code: 'FLAT100', description: 'Flat ₹100 off', discountType: 'flat', discountValue: 100, minOrder: 799, isActive: true },
  ]);

  const cache = products.map((p, i) => ({
    _id: String(i + 1),
    name: p.name,
    category: p.category,
    price: p.price,
    rating: p.rating,
    popularity: p.popularity,
    tags: p.tags,
  }));
  const cachePath = join(__dirname, '../../python-algorithms/products_cache.json');
  writeFileSync(cachePath, JSON.stringify(cache, null, 2));
  console.log('Python cache written');

  console.log('Seed complete!');
  console.log('Admin: admin@madcart.com / Admin@123');
  console.log('Demo: demo@madcart.com / Demo@123');
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
