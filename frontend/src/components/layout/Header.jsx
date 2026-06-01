import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { FiSearch, FiHeart, FiShoppingCart, FiUser, FiMoon, FiSun, FiPackage } from 'react-icons/fi';
import { toggleDarkMode } from '../../redux/slices/uiSlice';
import { useScrollHeader } from '../../hooks/useScrollHeader';
import { searchProducts } from '../../services/productApi';
import logo from '../../assets/logo.svg';
import './Header.css';

const CATEGORIES = ['Fashion', 'Electronics', 'Mobiles', 'Laptops', 'Groceries', 'Beauty', 'Furniture', 'Sports', 'Books', 'Toys', 'Accessories'];

export default function Header() {
  useScrollHeader();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const { darkMode, headerVisible } = useSelector((s) => s.ui);
  const cartCount = useSelector((s) => s.cart.items?.filter((i) => !i.savedForLater)?.length || 0);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (!query.trim()) { setSuggestions([]); return; }
    const t = setTimeout(async () => {
      const data = await searchProducts(query);
      setSuggestions(data.suggestions?.slice(0, 6) || []);
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  const handleSearch = (q = query) => {
    if (q.trim()) navigate(`/search?q=${encodeURIComponent(q.trim())}`);
    setSuggestions([]);
  };

  return (
    <header className={`header ${headerVisible ? 'visible' : 'hidden'}`}>
      <div className="container header-inner">
        <Link to="/" className="logo-link" aria-label="MadCart home">
          <img src={logo} alt="MadCart logo" className="logo" />
          <span className="tagline hide-mobile">Shop Smart. Shop MadCart.</span>
        </Link>

        <div className="search-wrap hide-mobile">
          <FiSearch className="search-icon" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Search products, brands..."
            aria-label="Search"
          />
          {suggestions.length > 0 && (
            <ul className="suggestions">
              {suggestions.map((s) => (
                <li key={s} onClick={() => { setQuery(s); handleSearch(s); }}>{s}</li>
              ))}
            </ul>
          )}
        </div>

        <nav className="nav-links hide-mobile">
          <div className="categories-dropdown">
            <span>Categories</span>
            <div className="dropdown-menu">
              {CATEGORIES.map((c) => (
                <Link key={c} to={`/category/${c}`}>{c}</Link>
              ))}
            </div>
          </div>
          <Link to="/wishlist"><FiHeart /> Wishlist</Link>
          <Link to="/cart" className="cart-link"><FiShoppingCart /> Cart {cartCount > 0 && <span className="badge">{cartCount}</span>}</Link>
          <Link to="/orders"><FiPackage /> Orders</Link>
          <Link to="/profile"><FiUser /> {user?.name?.split(' ')[0] || 'Account'}</Link>
          <button type="button" className="theme-btn" onClick={() => dispatch(toggleDarkMode())} aria-label="Toggle theme">
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </nav>
      </div>
    </header>
  );
}
