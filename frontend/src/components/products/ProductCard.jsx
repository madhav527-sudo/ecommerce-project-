import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiHeart, FiShoppingCart } from 'react-icons/fi';
import { addToCart } from '../../redux/slices/cartSlice';
import { toggleWishlist } from '../../redux/slices/wishlistSlice';
import ProductImage from './ProductImage';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlistIds = useSelector((s) => s.wishlist.items.map((p) => p._id));
  const inWishlist = wishlistIds.includes(product._id);

  const handleAddCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({ productId: product._id, product }));
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    dispatch(addToCart({ productId: product._id, product }));
    navigate('/checkout');
  };

  return (
    <article className="product-card fade-in">
      <Link to={`/product/${product._id}`} className="card-image-wrap">
        <ProductImage src={product.images?.main || product.image} alt={product.name} />
        {product.discountPercent > 0 && (
          <span className="discount-badge">{product.discountPercent}% OFF</span>
        )}
        <button
          type="button"
          className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
          onClick={(e) => {
            e.preventDefault();
            dispatch(toggleWishlist(product._id));
          }}
          aria-label="Wishlist"
        >
          <FiHeart />
        </button>
      </Link>
      <div className="card-body">
        <p className="brand">{product.brand}</p>
        <Link to={`/product/${product._id}`} className="name">{product.name}</Link>
        <div className="rating">
          <span>★ {product.rating}</span>
          <span className="reviews">({product.reviewCount})</span>
        </div>
        <div className="prices">
          <span className="current">₹{product.price?.toLocaleString('en-IN')}</span>
          <span className="original">₹{product.originalPrice?.toLocaleString('en-IN')}</span>
        </div>
        <div className="card-actions">
          <button type="button" className="btn btn-outline" onClick={handleAddCart}>
            <FiShoppingCart /> Add
          </button>
          <button type="button" className="btn" onClick={handleBuyNow}>Buy Now</button>
        </div>
      </div>
    </article>
  );
}
