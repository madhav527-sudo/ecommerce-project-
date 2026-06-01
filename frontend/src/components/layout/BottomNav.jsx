import { Link, useLocation } from 'react-router-dom';
import { FiHome, FiGrid, FiSearch, FiShoppingCart, FiUser } from 'react-icons/fi';
import { useSelector } from 'react-redux';
import './BottomNav.css';

export default function BottomNav() {
  const { pathname } = useLocation();
  const cartCount = useSelector((s) => s.cart.items?.length || 0);

  const links = [
    { to: '/', icon: FiHome, label: 'Home' },
    { to: '/categories', icon: FiGrid, label: 'Categories' },
    { to: '/search', icon: FiSearch, label: 'Search' },
    { to: '/cart', icon: FiShoppingCart, label: 'Cart', badge: cartCount },
    { to: '/profile', icon: FiUser, label: 'Profile' },
  ];

  return (
    <nav className="bottom-nav hide-desktop">
      {links.map(({ to, icon: Icon, label, badge }) => (
        <Link key={to} to={to} className={pathname === to ? 'active' : ''}>
          <Icon size={22} />
          <span>{label}</span>
          {badge > 0 && <em>{badge}</em>}
        </Link>
      ))}
    </nav>
  );
}
