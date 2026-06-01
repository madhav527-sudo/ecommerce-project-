import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const baseURL = `${API_URL.replace(/\/$/, '')}/api`;

const api = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 8000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('madcart_token');
  if (token && token !== 'guest') config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
