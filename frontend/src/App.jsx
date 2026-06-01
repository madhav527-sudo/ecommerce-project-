import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import BottomNav from './components/layout/BottomNav';
import ScrollToTop from './components/ScrollToTop';
import { useGuestMode } from './redux/slices/authSlice';
import { loadCartFromStorage } from './redux/slices/cartSlice';
import { loadWishlistFromStorage } from './redux/slices/wishlistSlice';

const Home = lazy(() => import('./pages/Home'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Category = lazy(() => import('./pages/Category'));
const Search = lazy(() => import('./pages/Search'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Profile = lazy(() => import('./pages/Profile'));
const Orders = lazy(() => import('./pages/Orders'));
const OrderTrack = lazy(() => import('./pages/OrderTrack'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const Categories = lazy(() => import('./pages/Categories'));

function Loading() {
  return <div className="container page"><div className="skeleton" style={{ height: 200 }} /></div>;
}

function AppShell() {
  const location = useLocation();
  const isPdp = location.pathname.startsWith('/product/');

  return (
    <>
      <ScrollToTop />
      <div className={isPdp ? 'hidden lg:block' : ''}>
        <Header />
      </div>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/category/:name" element={<Category />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/search" element={<Search />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/:id" element={<OrderTrack />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
      </Suspense>
      <div className={isPdp ? 'hidden lg:block' : ''}>
        <Footer />
      </div>
      <div className={isPdp ? 'lg:hidden' : ''}>
        <BottomNav />
      </div>
    </>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const darkMode = useSelector((s) => s.ui.darkMode);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    dispatch(useGuestMode());
    dispatch(loadCartFromStorage());
    dispatch(loadWishlistFromStorage());
  }, [dispatch]);

  return <AppShell />;
}
