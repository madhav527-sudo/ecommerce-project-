import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts, fetchRecommendations } from '../services/productApi';
import HeroSlider from '../components/home/HeroSlider';
import ProductCard from '../components/products/ProductCard';
import './Home.css';

const CATEGORIES = [
  'Fashion', 'Electronics', 'Mobiles', 'Laptops', 'Groceries', 'Beauty',
  'Furniture', 'Sports', 'Books', 'Toys', 'Accessories',
];

export default function Home() {
  const [recommended, setRecommended] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [flash, setFlash] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [rec, all, fl] = await Promise.all([
        fetchRecommendations(),
        fetchProducts({ limit: 24 }),
        fetchProducts({ flashSale: true, limit: 8 }),
      ]);
      setRecommended(rec.products || []);
      setAllProducts(all.products || []);
      setFlash(fl.products || []);
      setLoading(false);
    })();
  }, []);

  const displayProducts = allProducts.length ? allProducts : recommended;

  return (
    <main className="page home-page">
      <div className="container">
        <HeroSlider />

        <section className="categories-strip">
          {CATEGORIES.map((c) => (
            <Link key={c} to={`/category/${c}`} className="cat-chip">{c}</Link>
          ))}
        </section>

        <section className="section">
          <div className="section-head">
            <h2>All Products</h2>
            <Link to="/category/Fashion" className="view-all">View all →</Link>
          </div>
          {loading ? (
            <div className="grid-products">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="skeleton" style={{ height: 320 }} />
              ))}
            </div>
          ) : (
            <div className="grid-products">
              {displayProducts.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </section>

        {flash.length > 0 && (
          <section className="section">
            <h2>Flash Sale</h2>
            <div className="grid-products">
              {flash.map((p) => (
                <ProductCard key={`flash-${p._id}`} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
