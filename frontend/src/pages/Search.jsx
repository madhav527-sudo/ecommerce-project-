import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchProducts } from '../services/productApi';
import ProductCard from '../components/products/ProductCard';

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get('q') || '';
  const [products, setProducts] = useState([]);
  const [corrected, setCorrected] = useState('');

  useEffect(() => {
    if (!q) return;
    searchProducts(q).then((data) => {
      setProducts(data.products || []);
      setCorrected(data.corrected || q);
    });
  }, [q]);

  return (
    <main className="page">
      <div className="container">
        <h1>Search: {q}</h1>
        {corrected && corrected !== q && <p>Showing results for: <strong>{corrected}</strong></p>}
        <div className="grid-products" style={{ marginTop: 24 }}>
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
        {products.length === 0 && q && <p>No products found.</p>}
      </div>
    </main>
  );
}
