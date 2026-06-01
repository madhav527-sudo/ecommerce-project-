import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer hide-mobile">
      <div className="container footer-grid">
        <div>
          <h3>MadCart</h3>
          <p>Shop Smart. Shop MadCart.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link to="/category/Fashion">Fashion</Link>
          <Link to="/category/Electronics">Electronics</Link>
          <Link to="/category/Groceries">Groceries</Link>
        </div>
        <div>
          <h4>Account</h4>
          <Link to="/orders">Orders</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/delivery">Become Delivery Partner</Link>
        </div>
        <div>
          <h4>Support</h4>
          <Link to="/profile">Account</Link>
        </div>
      </div>
      <div className="footer-bottom container">
        <p>&copy; {new Date().getFullYear()} MadCart. All rights reserved.</p>
      </div>
    </footer>
  );
}
