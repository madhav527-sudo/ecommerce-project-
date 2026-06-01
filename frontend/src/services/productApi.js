import api from './api';
import { getLocalProduct, getLocalProducts, LOCAL_PRODUCTS } from '../data/localCatalog';

const API_TIMEOUT = 6000;

async function tryApi(fn) {
  try {
    const { data } = await fn();
    return data;
  } catch {
    return null;
  }
}

export async function fetchProducts(params = {}) {
  const data = await tryApi(() => api.get('/products', { params, timeout: API_TIMEOUT }));
  if (data?.products?.length) return data;
  return getLocalProducts(params);
}

export async function fetchProductById(id) {
  const data = await tryApi(() => api.get(`/products/${id}`, { timeout: API_TIMEOUT }));
  if (data?._id) return data;
  return getLocalProduct(id);
}

export async function fetchRecommendations() {
  const data = await tryApi(() => api.get('/recommendations', { timeout: API_TIMEOUT }));
  if (data?.products?.length) return data;
  return {
    title: 'Recommended For You',
    products: LOCAL_PRODUCTS.slice(0, 12),
  };
}

export async function searchProducts(query) {
  const data = await tryApi(() => api.get('/search', { params: { q: query }, timeout: API_TIMEOUT }));
  if (data?.products) return data;
  const { products } = getLocalProducts({ search: query, limit: 24 });
  return { query, corrected: query, suggestions: [], products };
}
