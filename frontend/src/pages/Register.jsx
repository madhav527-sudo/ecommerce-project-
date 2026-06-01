import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Auth.css';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('register');
  const [devOtp, setDevOtp] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    const { data } = await api.post('/auth/register', form);
    if (data.otp) setDevOtp(data.otp);
    setStep('otp');
  };

  const verifyOtp = async () => {
    await api.post('/auth/otp/verify', { email: form.email, otp });
    navigate('/login');
  };

  return (
    <main className="page auth-page">
      <div className="auth-card">
        <h1>Join MadCart</h1>
        {step === 'register' ? (
          <form onSubmit={handleRegister}>
            <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input required type="password" placeholder="Password (min 6)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            <button type="submit" className="btn">Register</button>
          </form>
        ) : (
          <div>
            <p>Enter OTP {devOtp && `(dev: ${devOtp})`}</p>
            <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="OTP" />
            <button type="button" className="btn" onClick={verifyOtp}>Verify</button>
          </div>
        )}
        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </main>
  );
}
