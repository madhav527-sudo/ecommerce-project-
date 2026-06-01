import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { removeFromCartLocal, updateQtyLocal } from '../redux/slices/cartSlice';
import ProductImage from '../components/products/ProductImage';

export default function Cart() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, totals } = useSelector((s) => s.cart);

  const active = items?.filter((i) => !i.savedForLater) || [];

  return (
    <main className="page">
      <div className="container cart-layout">
        <div>
          <h1>Shopping Cart</h1>
          {active.length === 0 ? (
            <p>Your cart is empty. <Link to="/">Continue shopping</Link></p>
          ) : (
            active.map((item) => (
              <div key={item.product?._id} className="cart-item">
                <ProductImage src={item.product?.images?.main} alt="" width={80} className="rounded-lg" />
                <div>
                  <strong>{item.product?.name}</strong>
                  <p>₹{item.product?.price?.toLocaleString('en-IN')}</p>
                  <div className="qty-row">
                    <button type="button" onClick={() => dispatch(updateQtyLocal({ productId: item.product._id, qty: item.qty - 1 }))}>-</button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => dispatch(updateQtyLocal({ productId: item.product._id, qty: item.qty + 1 }))}>+</button>
                  </div>
                </div>
                <button type="button" onClick={() => dispatch(removeFromCartLocal(item.product._id))}>Remove</button>
              </div>
            ))
          )}
        </div>
        <aside className="cart-summary">
          <h3>Price Details</h3>
          <div className="row"><span>Items</span><span>₹{totals.itemsPrice || 0}</span></div>
          <div className="row"><span>GST (18%)</span><span>₹{totals.taxPrice || 0}</span></div>
          <div className="row"><span>Delivery</span><span>₹{totals.shippingPrice || 0}</span></div>
          <div className="row total"><span>Total</span><span>₹{totals.totalPrice || 0}</span></div>
          <button
            type="button"
            className="btn"
            style={{ width: '100%', marginTop: 16 }}
            disabled={active.length === 0}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </main>
  );
}
