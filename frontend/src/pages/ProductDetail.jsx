import { useEffect, useLayoutEffect, useRef, useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  FiArrowLeft,
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiShare2,
  FiMapPin,
  FiRefreshCw,
  FiTruck,
  FiChevronDown,
  FiUser,
  FiShield,
  FiAward,
  FiTag,
  FiCreditCard,
  FiMaximize2,
  FiLayers,
} from 'react-icons/fi';
import { fetchProductById, fetchProducts } from '../services/productApi';
import { addToCart } from '../redux/slices/cartSlice';
import { toggleWishlist } from '../redux/slices/wishlistSlice';
import { initPdpCarousel } from '../utils/pdpCarousel';
import ProductImage from '../components/products/ProductImage';

const SIZES = ['S', 'M', 'L', 'XL', 'XXL', '3XL'];

function GalleryOverlays({ onSizeChart, slides, slideIndex }) {
  return (
    <>
      <span className="absolute bottom-4 left-4 px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-semibold tracking-wide z-10">
        #madcartSale
      </span>
      <div className="absolute bottom-4 right-4 flex gap-2 z-10">
        <button
          type="button"
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-[10px] lg:text-xs font-bold shadow-md hover:shadow-lg transition-shadow"
        >
          <FiLayers size={12} />
          VIEW SIMILAR
        </button>
        <button
          type="button"
          onClick={onSizeChart}
          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white text-[10px] lg:text-xs font-bold shadow-md hover:shadow-lg transition-shadow"
        >
          <FiMaximize2 size={12} />
          SIZE
        </button>
      </div>
      {slides.length > 1 && (
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 lg:hidden">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === slideIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </>
  );
}

function StarRow({ rating, size = 'md' }) {
  const full = Math.floor(rating);
  const cls = size === 'lg' ? 'text-lg' : 'text-sm';
  return (
    <span className={`inline-flex gap-0.5 ${cls}`} aria-label={`${rating} stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full ? 'text-amber-400' : 'text-gray-300'}>
          ★
        </span>
      ))}
    </span>
  );
}

function RatingBars({ rating, count }) {
  const dist = useMemo(() => {
    const r = rating || 4;
    return [
      { star: 5, pct: Math.min(95, Math.round(r * 18 + 10)) },
      { star: 4, pct: Math.round(25 - r * 2) },
      { star: 3, pct: Math.round(12 - r) },
      { star: 2, pct: Math.round(6 - r / 2) },
      { star: 1, pct: Math.max(2, Math.round(8 - r * 1.5)) },
    ];
  }, [rating]);

  return (
    <div className="flex flex-col gap-2 flex-1">
      {dist.map(({ star, pct }) => (
        <div key={star} className="flex items-center gap-2 text-xs text-gray-600">
          <span className="w-3">{star}</span>
          <span className="text-amber-400 text-[10px]">★</span>
          <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="w-8 text-right tabular-nums">{pct}%</span>
        </div>
      ))}
      <p className="text-xs text-gray-500 mt-1">{count} Ratings</p>
    </div>
  );
}

function ActionButtons({ inWishlist, addedBag, onShare, onWishlist, onAddToBag, className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={onShare}
        className="w-12 h-12 lg:w-14 lg:h-14 flex-shrink-0 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all bg-white"
        aria-label="Share"
      >
        <FiShare2 size={20} />
      </button>
      <button
        type="button"
        onClick={onWishlist}
        className={`w-12 h-12 lg:w-14 lg:h-14 flex-shrink-0 rounded-lg border flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all bg-white ${
          inWishlist ? 'border-red-300 text-red-500' : 'border-gray-300 text-gray-800'
        }`}
        aria-label="Favorite"
      >
        <FiHeart size={20} fill={inWishlist ? 'currentColor' : 'none'} />
      </button>
      <button
        type="button"
        onClick={onAddToBag}
        className={`flex-1 lg:max-w-md h-12 lg:h-14 rounded-lg flex items-center justify-center gap-2 font-bold text-white text-sm lg:text-base hover:opacity-90 active:scale-[0.98] transition-all ${
          addedBag ? 'bg-madcart-green' : 'bg-charcoal'
        }`}
      >
        <FiShoppingBag size={18} />
        {addedBag ? 'Added!' : 'Add To Bag'}
      </button>
    </div>
  );
}

function DiscoveryCard({ product, onWishlist }) {
  const discount = product.discountPercent || 0;
  const madcartPrice = Math.round(product.price * 0.9);

  return (
    <article className="relative flex flex-col bg-white rounded-lg overflow-hidden border border-divider hover:shadow-lg transition-shadow">
      <Link to={`/product/${product._id}`} className="block relative aspect-[3/4] lg:aspect-[4/5] bg-gray-100">
        <ProductImage
          src={product.images?.main}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onWishlist(product._id);
          }}
          className="absolute bottom-2 right-2 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center active:scale-90 transition-transform"
          aria-label="Add to wishlist"
        >
          <FiHeart className="text-gray-700" size={16} />
        </button>
      </Link>
      <div className="p-2.5 space-y-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-gray-900">madcart</p>
        <p className="text-xs text-gray-800 line-clamp-2 leading-snug font-normal">{product.name}</p>
        <div className="flex items-center gap-1">
          <StarRow rating={product.rating} size="sm" />
          <span className="text-[10px] text-gray-500">({product.reviewCount})</span>
        </div>
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span className="text-sm font-bold">₹{product.price?.toLocaleString('en-IN')}</span>
          <span className="text-[10px] text-gray-400 line-through">
            ₹{product.originalPrice?.toLocaleString('en-IN')}
          </span>
          {discount > 0 && (
            <span className="text-[10px] font-semibold text-madcart-green">{discount}% off</span>
          )}
        </div>
        <p className="text-[11px] font-semibold text-madcart-blue">
          madcart Price ₹{madcartPrice.toLocaleString('en-IN')}
        </p>
        <p className="text-[10px] text-gray-600 flex items-center gap-1">
          <FiTruck size={12} className="text-madcart-blue" />
          In 2-Days
        </p>
      </div>
    </article>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const cartItems = useSelector((s) => s.cart.items);
  const wishlistIds = useSelector((s) => s.wishlist.items.map((p) => p._id));

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [selectedSize, setSelectedSize] = useState('M');
  const [slideIndex, setSlideIndex] = useState(0);
  const [showMoreDetails, setShowMoreDetails] = useState(false);
  const [showSizeChart, setShowSizeChart] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [addedBag, setAddedBag] = useState(false);

  const trackRef = useRef(null);
  const cartCount = cartItems?.filter((i) => !i.savedForLater)?.length || 1;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    fetchProductById(id).then((data) => {
      if (data) {
        setProduct(data);
        setFavorited(false);
      }
    });
  }, [id]);

  useEffect(() => {
    if (!product) return;
    fetchProducts({ limit: 8, category: product.category }).then((data) => {
      setRelated((data.products || []).filter((p) => p._id !== id).slice(0, 6));
    });
  }, [product, id]);

  useEffect(() => {
    if (!trackRef.current || !product) return;
    return initPdpCarousel(trackRef.current, setSlideIndex);
  }, [product]);

  const slides = useMemo(() => {
    if (!product) return [];
    const { main, side, back, gallery } = product.images || {};
    const list = [...new Set([main, side, back, ...(gallery || [])].filter(Boolean))];
    if (list.length) return list;
    return [`https://picsum.photos/seed/madcart-${product._id}/600/750`];
  }, [product]);

  const handleAddToBag = () => {
    dispatch(addToCart({ productId: product._id, qty: 1, product }));
    setAddedBag(true);
    setTimeout(() => setAddedBag(false), 2000);
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product._id));
    setFavorited((f) => !f);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-charcoal border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const madcartPrice = Math.round(product.price * 0.9);
  const inWishlist = wishlistIds.includes(product._id) || favorited;
  const displayTitle = product.name.includes('T-Shirt')
    ? product.name
    : `Men Logo Print Regular Fit Crew-Neck ${product.name}`;

  const goShare = () => {
    if (navigator.share) navigator.share({ title: product.name, url: window.location.href });
  };

  return (
    <div className="min-h-screen bg-page font-sans text-gray-900 pb-24 lg:pb-16 w-full relative">
      {/* Mobile-only sticky header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-header safe-top">
        <div className="flex items-center justify-between h-14 px-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center -ml-2 active:scale-90 transition-transform"
            aria-label="Go back"
          >
            <FiArrowLeft size={22} strokeWidth={2} />
          </button>
          <div className="flex items-center gap-4">
            <Link
              to="/search"
              className="active:scale-90 transition-transform"
              aria-label="Search"
            >
              <FiSearch size={22} />
            </Link>
            <Link
              to="/wishlist"
              className="active:scale-90 transition-transform"
              aria-label="Wishlist"
            >
              <FiHeart size={22} />
            </Link>
            <Link
              to="/cart"
              className="relative active:scale-90 transition-transform"
              aria-label="Cart"
            >
              <FiShoppingBag size={22} />
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center bg-red-600 text-white text-[10px] font-bold rounded-full">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="pt-14 lg:pt-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:py-8">
        {/* Desktop breadcrumb */}
        <nav className="hidden lg:flex items-center gap-2 text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-gray-900">Home</Link>
          <span>/</span>
          <Link to={`/category/${product.category}`} className="hover:text-gray-900">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate max-w-md">{product.name}</span>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-16 lg:items-start">
          {/* ——— GALLERY COLUMN ——— */}
          <section aria-label="Product gallery" className="lg:sticky lg:top-24">
            {/* Mobile swipe carousel */}
            <div className="lg:hidden relative overflow-hidden bg-gray-100 rounded-lg">
              <div ref={trackRef} className="flex w-full touch-pan-y cursor-grab active:cursor-grabbing">
                {slides.map((src, i) => (
                  <div key={i} data-slide className="min-w-full flex-shrink-0 aspect-[3/4] relative">
                    <ProductImage src={src} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <GalleryOverlays onSizeChart={() => setShowSizeChart(true)} slides={slides} slideIndex={slideIndex} />
            </div>

            {/* Desktop gallery with thumbnails */}
            <div className="hidden lg:flex gap-4">
              <div className="flex flex-col gap-3 w-20 xl:w-24">
                {slides.map((src, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlideIndex(i)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      slideIndex === i ? 'border-charcoal ring-2 ring-charcoal/20' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <ProductImage src={src} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
              <div className="flex-1 relative rounded-xl overflow-hidden bg-gray-100 aspect-[4/5] max-h-[720px]">
                <ProductImage
                  src={slides[slideIndex] || slides[0]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <GalleryOverlays onSizeChart={() => setShowSizeChart(true)} slides={slides} slideIndex={slideIndex} />
              </div>
            </div>
          </section>

          {/* ——— INFO COLUMN ——— */}
          <section aria-label="Product information" className="lg:pt-2">
          <div className="pt-5 lg:pt-0 pb-4 border-b border-divider lg:border-0">
            <p className="text-sm lg:text-base font-extrabold tracking-[0.2em] text-gray-900 uppercase">
              {product.brand?.toUpperCase() || 'MADCART'}
            </p>
            <h1 className="mt-2 text-base lg:text-2xl xl:text-3xl font-light text-gray-800 leading-snug">{displayTitle}</h1>
            <div className="mt-2 flex items-center gap-2">
              <StarRow rating={product.rating} />
              <span className="text-xs text-gray-500">({product.reviewCount})</span>
            </div>

            <div className="mt-4">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight">
                  ₹{product.price?.toLocaleString('en-IN')}
                </span>
                <span className="text-sm text-gray-500">
                  MRP{' '}
                  <span className="line-through decoration-gray-400">
                    ₹{product.originalPrice?.toLocaleString('en-IN')}
                  </span>
                </span>
                <span className="text-sm font-bold text-madcart-green">
                  {product.discountPercent}% off
                </span>
              </div>
              <p className="mt-1 text-xs text-gray-400 font-light">Price inclusive of all taxes</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-madcart-cyan p-3 border border-blue-100">
                <div className="flex items-start gap-2">
                  <FiTag className="text-madcart-blue shrink-0 mt-0.5" size={18} />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-gray-800">
                      madcart Price ₹ {madcartPrice.toLocaleString('en-IN')}
                    </p>
                    <div className="mt-2 border border-dashed border-madcart-blue/40 rounded px-2 py-1">
                      <code className="text-xs font-bold text-madcart-blue">MADCART50</code>
                    </div>
                    <button type="button" className="text-[10px] text-madcart-blue underline mt-1">
                      T&amp;C
                    </button>
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-madcart-cyan p-3 border border-blue-100">
                <div className="flex items-start gap-2">
                  <FiCreditCard className="text-madcart-blue shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-[11px] font-semibold text-gray-800 leading-snug">
                      10% cashback on select bank cards
                    </p>
                    <button type="button" className="text-[10px] text-madcart-blue underline mt-2">
                      T&amp;C
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-3 flex gap-4 text-xs lg:text-sm font-medium text-madcart-blue">
              <button type="button" className="hover:underline">+1 Coupon offers</button>
              <button type="button" className="hover:underline">+12 Bank offers</button>
            </div>

            {/* Desktop actions — inline */}
            <ActionButtons
              className="hidden lg:flex mt-8"
              inWishlist={inWishlist}
              addedBag={addedBag}
              onShare={goShare}
              onWishlist={handleWishlist}
              onAddToBag={handleAddToBag}
            />
          </div>

        {/* ——— Size & Delivery ——— */}
        <div className="py-5 border-b border-divider" aria-label="Size and delivery">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-gray-900">Select Size</h2>
            <button
              type="button"
              onClick={() => setShowSizeChart((s) => !s)}
              className="text-sm font-medium text-madcart-blue active:opacity-70"
            >
              Size Chart
            </button>
          </div>
          <div className="flex flex-wrap gap-2 lg:gap-3">
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`min-w-[44px] lg:min-w-[52px] h-11 lg:h-12 border rounded-lg text-sm font-medium transition-all hover:border-charcoal ${
                  selectedSize === size
                    ? 'border-charcoal bg-charcoal text-white'
                    : 'border-gray-300 bg-white text-gray-800'
                }`}
              >
                {size}
              </button>
            ))}
          </div>

          {showSizeChart && (
            <div className="mt-3 p-3 bg-surface rounded-lg text-xs text-gray-600 animate-fade-in">
              <table className="w-full text-center">
                <thead>
                  <tr className="font-semibold">
                    <th className="py-1">Size</th>
                    <th>Chest</th>
                    <th>Length</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZES.map((s) => (
                    <tr key={s}>
                      <td className="py-1">{s}</td>
                      <td>{36 + SIZES.indexOf(s) * 2}&quot;</td>
                      <td>{26 + SIZES.indexOf(s)}&quot;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-5 rounded-xl bg-surface p-4 space-y-4">
            <div className="flex items-start gap-3">
              <FiMapPin className="text-madcart-blue shrink-0 mt-0.5" size={20} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">
                  Deliver to 400001 — Mumbai, Maharashtra
                </p>
              </div>
              <button type="button" className="text-sm font-semibold text-madcart-blue shrink-0">
                Change
              </button>
            </div>
            <div className="border-t border-divider pt-4">
              <div className="flex items-start gap-3">
                <FiRefreshCw className="text-gray-700 shrink-0 mt-0.5" size={18} />
                <div>
                  <p className="text-sm font-semibold text-gray-900">7 day Return and Exchange</p>
                  <button type="button" className="text-xs text-madcart-blue underline mt-1">
                    Return Policies
                  </button>
                </div>
              </div>
            </div>
            <div className="border-t border-divider pt-4 flex items-center gap-3">
              <FiCreditCard className="text-gray-700" size={18} />
              <p className="text-sm text-gray-700">Check COD availability at checkout</p>
            </div>
          </div>
        </div>
          </section>
        </div>

        {/* ——— Full-width sections below hero grid ——— */}
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 xl:gap-16 mt-4 lg:mt-12">
        <section className="py-5 lg:py-8 border-b lg:border border-divider lg:rounded-xl lg:px-6 lg:bg-white" aria-label="Product details">
          <h2 className="text-sm font-semibold text-gray-900 mb-4">My Product Details</h2>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            <div>
              <dt className="text-gray-500 text-xs">Style Type</dt>
              <dd className="font-medium">Crew</dd>
            </div>
            <div>
              <dt className="text-gray-500 text-xs">Sleeve</dt>
              <dd className="font-medium">Short</dd>
            </div>
            <div>
              <dt className="text-gray-500 text-xs">Length</dt>
              <dd className="font-medium">Medium</dd>
            </div>
            <div>
              <dt className="text-gray-500 text-xs">Package Contains</dt>
              <dd className="font-medium">1 Item</dd>
            </div>
            <div>
              <dt className="text-gray-500 text-xs">Transparency</dt>
              <dd className="font-medium">Opaque</dd>
            </div>
            <div>
              <dt className="text-gray-500 text-xs">Primary Color</dt>
              <dd className="font-medium">Black</dd>
            </div>
          </dl>

          {showMoreDetails && (
            <dl className="grid grid-cols-1 gap-2 mt-3 text-sm text-gray-700 animate-fade-in">
              <div>
                <dt className="text-gray-500 text-xs">Material</dt>
                <dd>Soft premium cotton blend for all-day comfort</dd>
              </div>
              <div>
                <dt className="text-gray-500 text-xs">Wash Care</dt>
                <dd>Machine wash cold, do not bleach, tumble dry low</dd>
              </div>
              <div>
                <dt className="text-gray-500 text-xs">Category</dt>
                <dd>{product.category}</dd>
              </div>
            </dl>
          )}

          <button
            type="button"
            onClick={() => setShowMoreDetails((v) => !v)}
            className="mt-4 text-sm text-madcart-blue font-medium flex items-center gap-1 ml-auto"
          >
            More details
            <FiChevronDown
              className={`transition-transform duration-300 ${showMoreDetails ? 'rotate-180' : ''}`}
            />
          </button>

          <div className="mt-6 grid grid-cols-3 gap-4 lg:gap-6 pt-5 border-t border-divider">
            <div className="text-center px-2">
              <FiUser className="mx-auto text-madcart-blue mb-2" size={24} />
              <p className="text-xs lg:text-sm leading-tight text-gray-700 font-medium">45 Million+ Happy Customers</p>
            </div>
            <div className="text-center px-2 border-x border-divider">
              <FiAward className="mx-auto text-madcart-blue mb-2" size={24} />
              <p className="text-xs lg:text-sm leading-tight text-gray-700 font-medium">Genuine Product</p>
            </div>
            <div className="text-center px-2">
              <FiShield className="mx-auto text-madcart-blue mb-2" size={24} />
              <p className="text-xs lg:text-sm leading-tight text-gray-700 font-medium">Quality Checked</p>
            </div>
          </div>
        </section>

        <section className="py-5 lg:py-8 border-b lg:border border-divider lg:rounded-xl lg:px-6 lg:bg-white" aria-label="Ratings">
          <h2 className="text-sm lg:text-lg font-semibold text-gray-900 mb-4">Ratings</h2>
          <div className="flex gap-6 lg:gap-10">
            <div className="flex flex-col items-center justify-center pr-4 lg:pr-8">
              <span className="text-4xl lg:text-5xl font-extrabold text-gray-900">{product.rating}</span>
              <StarRow rating={product.rating} size="lg" />
              <p className="text-xs text-gray-500 mt-2">{product.reviewCount} Ratings</p>
            </div>
            <div className="w-px bg-divider self-stretch" />
            <RatingBars rating={product.rating} count={product.reviewCount} />
          </div>
        </section>
        </div>

        <section className="py-8 lg:py-12 mt-4 lg:mt-8 rounded-xl lg:bg-surface lg:px-6" aria-label="Recently viewed products">
          <h2 className="text-sm lg:text-xl font-semibold text-gray-900 mb-6">Shop From Recently Viewed</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
            {(related.length ? related : [product]).map((p) => (
              <DiscoveryCard
                key={p._id}
                product={p}
                onWishlist={(pid) => dispatch(toggleWishlist(pid))}
              />
            ))}
          </div>
        </section>
      </main>

      {/* Mobile fixed bottom bar */}
      <footer className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-divider shadow-sticky safe-bottom px-4 py-3">
        <ActionButtons
          inWishlist={inWishlist}
          addedBag={addedBag}
          onShare={goShare}
          onWishlist={handleWishlist}
          onAddToBag={handleAddToBag}
        />
      </footer>

      <style>{`
        .safe-top { padding-top: env(safe-area-inset-top); }
        .safe-bottom { padding-bottom: env(safe-area-inset-bottom); }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.3s ease; }
      `}</style>
    </div>
  );
}
