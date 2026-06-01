import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, totals } = useSelector((s) => s.cart);
  const active = items?.filter((i) => !i.savedForLater) || [];

  const placeOrder = () => {
    alert('Order placed successfully! (Guest checkout — no login required)');
    navigate('/');
  };

  if (active.length === 0) {
    return (
      <main className="page container">
        <p>Cart is empty. <button type="button" className="btn" onClick={() => navigate('/')}>Shop now</button></p>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container checkout-layout">
        <section>
          <h2>Delivery Address</h2>
          <div className="address-card">
            <p><strong>Guest Shopper</strong></p>
            <p>123 Main Street, Mumbai, Maharashtra 400001</p>
          </div>
          <h2 style={{ marginTop: 24 }}>Payment</h2>
          <label className="payment-option"><input type="radio" name="pay" defaultChecked /> Cash on Delivery</label>
          <label className="payment-option"><input type="radio" name="pay" /> UPI / Card (demo)</label>
        </section>
        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="row total"><span>Total</span><span>₹{totals.totalPrice}</span></div>
          <button type="button" className="btn" style={{ width: '100%' }} onClick={placeOrder}>
            Place Order
          </button>
        </aside>
      </div>
    </main>
  );
}
