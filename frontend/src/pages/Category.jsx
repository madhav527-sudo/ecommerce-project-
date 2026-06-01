import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { fetchProducts } from '../services/productApi';
import ProductCard from '../components/products/ProductCard';

const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Ratings' },
  { value: 'popularity', label: 'Popularity' },
];

export default function Category() {
  const { name } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const sort = searchParams.get('sort') || '';

  useEffect(() => {
    setPage(1);
  }, [name, sort]);

  useEffect(() => {
    fetchProducts({ category: name, page, limit: 20, sort }).then((data) => {
      setProducts(data.products || []);
      setPages(data.pages || 1);
    });
  }, [name, page, sort]);

  return (
    <main className="page">
      <div className="container">
        <div className="page-header">
          <h1>{name}</h1>
          <select value={sort} onChange={(e) => setSearchParams({ sort: e.target.value })}>
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div className="grid-products">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
        {pages > 1 && (
          <div className="pagination">
            <button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
            <span>Page {page} of {pages}</span>
            <button type="button" disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </div>
    </main>
  );
}
