import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadWishlistFromStorage } from '../redux/slices/wishlistSlice';
import ProductCard from '../components/products/ProductCard';

export default function Wishlist() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.wishlist.items);

  useEffect(() => {
    dispatch(loadWishlistFromStorage());
  }, [dispatch]);

  return (
    <main className="page">
      <div className="container">
        <h1>My Wishlist</h1>
        <div className="grid-products" style={{ marginTop: 24 }}>
          {items.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
        {items.length === 0 && <p>Your wishlist is empty.</p>}
      </div>
    </main>
  );
}
