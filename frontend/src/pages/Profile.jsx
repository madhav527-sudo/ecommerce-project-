import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, fetchMe } from '../redux/slices/authSlice';
import api from '../services/api';

export default function Profile() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const [addresses, setAddresses] = useState([]);

  useEffect(() => {
    if (!user) return;
    api.get('/addresses').then((r) => setAddresses(r.data));
  }, [user]);

  if (!user) {
    return (
      <main className="page container">
        <p><Link to="/login">Login</Link> to view profile.</p>
      </main>
    );
  }

  const handleLogout = async () => {
    await api.post('/auth/logout');
    dispatch(logout());
    navigate('/');
  };

  return (
    <main className="page">
      <div className="container" style={{ maxWidth: 600 }}>
        <h1>My Profile</h1>
        <div className="profile-card">
          <div className="avatar">{user.name?.[0]}</div>
          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.phone || 'No phone'}</p>
          </div>
        </div>
        <nav className="profile-links">
          <Link to="/orders">Order History</Link>
          <Link to="/wishlist">Wishlist</Link>
          <Link to="/delivery">Delivery Partner</Link>
          {user.role === 'admin' && <Link to="/admin">Admin Dashboard</Link>}
        </nav>
        <h3>Saved Addresses</h3>
        {addresses.map((a) => (
          <p key={a._id}>{a.line1}, {a.city} — {a.pincode}</p>
        ))}
        <button type="button" className="btn btn-outline" style={{ marginTop: 24 }} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </main>
  );
}
