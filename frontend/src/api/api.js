const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

async function request(path, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opts
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json();
}

export const Users = {
  list: () => request('/users'),
  create: (data) => request('/users', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/users/${id}`, { method: 'DELETE' })
};

export const Categories = {
  list: () => request('/category'),
  create: (data) => request('/category', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/category/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/category/${id}`, { method: 'DELETE' })
};

export const Products = {
  list: () => request('/products'),
  create: (data) => request('/products', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => request(`/products/${id}`, { method: 'DELETE' })
};

export const Orders = {
  create: (data) => request('/orders', { method: 'POST', body: JSON.stringify(data) }),
  list: () => request('/orders')
};

export const Dashboard = {
  summary: () => request('/dashboard')
};
