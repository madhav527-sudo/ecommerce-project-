import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function Orders() {
  const { user } = useSelector((s) => s.auth);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user) api.get('/orders/my').then((r) => setOrders(r.data));
  }, [user]);

  if (!user) return <main className="page container"><Link to="/login">Login</Link> to view orders.</main>;

  return (
    <main className="page">
      <div className="container">
        <h1>My Orders</h1>
        {orders.map((o) => (
          <Link key={o._id} to={`/orders/${o._id}`} className="order-card">
            <div>
              <strong>Order #{o._id.slice(-6)}</strong>
              <p>{new Date(o.createdAt).toLocaleDateString()} — {o.status}</p>
            </div>
            <span>₹{o.totalPrice}</span>
          </Link>
        ))}
        {orders.length === 0 && <p>No orders yet.</p>}
      </div>
    </main>
  );
}
