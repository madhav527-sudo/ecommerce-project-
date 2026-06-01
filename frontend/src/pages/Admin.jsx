import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function Admin() {
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    api.get('/admin/dashboard').then((r) => setDashboard(r.data)).catch(() => navigate('/'));
  }, [user, navigate]);

  if (!dashboard) return <div className="container page"><div className="skeleton" style={{ height: 300 }} /></div>;

  const { stats, recentOrders, salesByMonth } = dashboard;

  return (
    <main className="page admin-page">
      <div className="container">
        <h1>Admin Dashboard</h1>
        <div className="admin-stats">
          <div className="stat-card"><span>Users</span><strong>{stats.users}</strong></div>
          <div className="stat-card"><span>Products</span><strong>{stats.products}</strong></div>
          <div className="stat-card"><span>Orders</span><strong>{stats.orders}</strong></div>
          <div className="stat-card"><span>Revenue</span><strong>₹{stats.revenue?.toLocaleString('en-IN')}</strong></div>
        </div>

        <section>
          <h2>Revenue Chart</h2>
          <div className="chart-bars">
            {salesByMonth?.map((m) => (
              <div key={m._id} className="bar-wrap">
                <div className="bar" style={{ height: `${Math.min(100, m.revenue / 1000)}px` }} />
                <span>{m._id}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>Recent Orders</h2>
          <table className="admin-table">
            <thead>
              <tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr>
            </thead>
            <tbody>
              {recentOrders?.map((o) => (
                <tr key={o._id}>
                  <td>#{o._id.slice(-6)}</td>
                  <td>{o.user?.email}</td>
                  <td>₹{o.totalPrice}</td>
                  <td>{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
}
