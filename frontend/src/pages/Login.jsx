import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../redux/slices/authSlice';
import api from '../services/api';
import './Auth.css';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, needsOtp } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ email: '', password: '' });
  const [otp, setOtp] = useState('');
  const [forgot, setForgot] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login(form));
    if (login.fulfilled.match(result)) navigate('/');
    if (result.payload === 'Please verify OTP first') setForgot(false);
  };

  const verifyOtp = async () => {
    await api.post('/auth/otp/verify', { email: form.email, otp });
    const result = await dispatch(login(form));
    if (login.fulfilled.match(result)) navigate('/');
  };

  const sendForgotOtp = async () => {
    await api.post('/auth/forgot-password', { email: form.email });
    setForgot(true);
  };

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  return (
    <main className="page auth-page">
      <div className="auth-card">
        <h1>Login to MadCart</h1>
        <p className="tagline">Shop Smart. Shop MadCart.</p>

        {needsOtp ? (
          <div>
            <p>Enter OTP sent to your email (check dev console)</p>
            <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="6-digit OTP" />
            <button type="button" className="btn" onClick={verifyOtp}>Verify OTP</button>
          </div>
        ) : forgot ? (
          <div>
            <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="OTP" />
            <input type="password" placeholder="New password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="button" className="btn" onClick={async () => {
              await api.post('/auth/reset-password', { email: form.email, otp, newPassword: form.password });
              navigate('/');
            }}>Reset Password</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <input type="email" required placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input type="password" required placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn" disabled={loading}>{loading ? 'Loading...' : 'Login'}</button>
          </form>
        )}

        <button type="button" className="link-btn" onClick={() => { dispatch(clearError()); sendForgotOtp(); }}>Forgot password?</button>
        <a href={`${API_URL}/api/auth/google`} className="btn btn-outline google-btn">Continue with Google</a>
        <p>New here? <Link to="/register">Create account</Link></p>
        <p className="demo-hint">Demo: demo@madcart.com / Demo@123</p>
      </div>
    </main>
  );
}
