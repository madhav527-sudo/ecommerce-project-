import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    api.get('/categories').then((r) => setCategories(r.data));
  }, []);

  return (
    <main className="page">
      <div className="container">
        <h1>All Categories</h1>
        <div className="grid-products" style={{ marginTop: 24 }}>
          {categories.map((c) => (
            <Link key={c._id} to={`/category/${c.name}`} className="product-card" style={{ padding: 16, textAlign: 'center' }}>
              <img src={c.image} alt={c.name} style={{ borderRadius: 8, marginBottom: 12 }} />
              <strong>{c.name}</strong>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
