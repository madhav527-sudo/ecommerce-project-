import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function Delivery() {
  const { user } = useSelector((s) => s.auth);
  const [partner, setPartner] = useState(null);
  const [available, setAvailable] = useState([]);

  const load = () => {
    api.get('/delivery/dashboard').then((r) => setPartner(r.data)).catch(() => setPartner(null));
    api.get('/delivery/orders').then((r) => setAvailable(r.data));
  };

  useEffect(() => {
    if (user) load();
  }, [user]);

  const register = async () => {
    await api.post('/delivery/register', { vehicleType: 'Bike' });
    load();
  };

  const toggleOnline = async () => {
    await api.put('/delivery/online', { isOnline: !partner?.isOnline });
    load();
  };

  if (!user) return <main className="page container"><Link to="/login">Login</Link></main>;

  if (!partner) {
    return (
      <main className="page container">
        <h1>Become a Delivery Partner</h1>
        <p>Students can earn by delivering orders. Go online, accept orders, track earnings.</p>
        <button type="button" className="btn" onClick={register}>Register as Partner</button>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <h1>Delivery Partner</h1>
        <div className="admin-stats">
          <div className="stat-card"><span>Daily</span><strong>₹{partner.dailyEarnings}</strong></div>
          <div className="stat-card"><span>Monthly</span><strong>₹{partner.monthlyEarnings}</strong></div>
          <div className="stat-card"><span>Total</span><strong>₹{partner.totalEarnings}</strong></div>
          <div className="stat-card"><span>Deliveries</span><strong>{partner.completedDeliveries}</strong></div>
        </div>
        <button type="button" className={`btn ${partner.isOnline ? 'btn-outline' : ''}`} onClick={toggleOnline}>
          {partner.isOnline ? 'Go Offline' : 'Go Online'}
        </button>

        <h2 style={{ marginTop: 32 }}>Available Orders</h2>
        {available.map((o) => (
          <div key={o._id} className="order-card">
            <span>#{o._id.slice(-6)} — ₹{o.totalPrice}</span>
            <button type="button" className="btn btn-sm" onClick={async () => {
              await api.post(`/delivery/orders/${o._id}/accept`);
              load();
            }}>Accept</button>
          </div>
        ))}
      </div>
    </main>
  );
}
