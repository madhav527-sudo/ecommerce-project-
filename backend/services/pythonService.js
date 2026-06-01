const PYTHON_URL = process.env.PYTHON_API_URL || 'http://localhost:8000';

export async function trieSearch(query, limit = 10) {
  try {
    const res = await fetch(`${PYTHON_URL}/search?q=${encodeURIComponent(query)}&limit=${limit}`);
    if (!res.ok) throw new Error('Search service unavailable');
    return await res.json();
  } catch {
    return { suggestions: [], corrected: query };
  }
}

export async function getRecommendations(userId, productIds = [], interests = []) {
  try {
    const res = await fetch(`${PYTHON_URL}/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, product_ids: productIds, interests }),
    });
    if (!res.ok) throw new Error('Recommendation service unavailable');
    return await res.json();
  } catch {
    return { product_ids: [] };
  }
}

export async function sortProducts(products, sortBy) {
  try {
    const res = await fetch(`${PYTHON_URL}/sort`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ products, sort_by: sortBy }),
    });
    if (!res.ok) throw new Error('Sort service unavailable');
    const data = await res.json();
    return data.products || products;
  } catch {
    return products;
  }
}
