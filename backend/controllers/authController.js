import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE || '7d' });

const sendToken = (user, res, status = 200) => {
  const token = signToken(user._id);
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.status(status).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    token,
  });
};

export const register = async (req, res) => {
  const { name, email, password, phone } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: 'Email already registered' });

  const user = await User.create({ name, email, password, phone });
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) };
  await user.save();

  res.status(201).json({
    message: 'Registered. Verify OTP sent to email (dev: check console)',
    otp: process.env.NODE_ENV === 'development' ? otp : undefined,
    userId: user._id,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }
  if (!user.isVerified) {
    return res.status(403).json({ message: 'Please verify OTP first', needsOtp: true });
  }
  sendToken(user, res);
};

export const verifyOtp = async (req, res) => {
  const { email, otp } = req.body;
  const user = await User.findOne({ email });
  if (!user?.otp?.code) return res.status(400).json({ message: 'No OTP pending' });
  if (user.otp.expiresAt < new Date()) return res.status(400).json({ message: 'OTP expired' });
  if (user.otp.code !== otp) return res.status(400).json({ message: 'Invalid OTP' });

  user.isVerified = true;
  user.otp = undefined;
  await user.save();
  sendToken(user, res);
};

export const sendOtp = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: 'User not found' });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) };
  await user.save();

  console.log(`OTP for ${email}: ${otp}`);
  res.json({
    message: 'OTP sent',
    otp: process.env.NODE_ENV === 'development' ? otp : undefined,
  });
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.json({ message: 'If account exists, OTP sent' });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  user.otp = { code: otp, expiresAt: new Date(Date.now() + 10 * 60 * 1000) };
  await user.save();
  console.log(`Reset OTP for ${email}: ${otp}`);
  res.json({ message: 'OTP sent', otp: process.env.NODE_ENV === 'development' ? otp : undefined });
};

export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user?.otp || user.otp.code !== otp) {
    return res.status(400).json({ message: 'Invalid OTP' });
  }
  user.password = newPassword;
  user.otp = undefined;
  user.isVerified = true;
  await user.save();
  sendToken(user, res);
};

export const getMe = async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json(user);
};

export const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  const { name, phone, avatar } = req.body;
  if (name) user.name = name;
  if (phone) user.phone = phone;
  if (avatar) user.avatar = avatar;
  await user.save();
  res.json(user);
};

export const changePassword = async (req, res) => {
  const user = await User.findById(req.user._id).select('+password');
  const { currentPassword, newPassword } = req.body;
  if (!(await user.matchPassword(currentPassword))) {
    return res.status(400).json({ message: 'Current password incorrect' });
  }
  user.password = newPassword;
  await user.save();
  res.json({ message: 'Password updated' });
};

export const logout = (req, res) => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.json({ message: 'Logged out' });
};

export const googleCallback = async (req, res) => {
  if (!req.user) return res.redirect(`${process.env.CLIENT_URL}/login?error=google`);
  const token = signToken(req.user._id);
  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  res.redirect(`${process.env.CLIENT_URL}/?token=${token}`);
};
