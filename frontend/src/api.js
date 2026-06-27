const BASE       = '/api/perfumes';
const AUTH_BASE  = '/api/auth';
const ADMIN_BASE = '/api/admin';

function getToken() {
  return localStorage.getItem('parfumerie_token') || '';
}

function jsonHeaders(withAuth = false) {
  const h = { 'Content-Type': 'application/json' };
  if (withAuth) {
    const t = getToken();
    if (t) h['Authorization'] = `Bearer ${t}`;
  }
  return h;
}

export const fetchPerfumes = () =>
  fetch(BASE).then(r => { if (!r.ok) throw new Error('Failed to fetch'); return r.json(); });

export const createPerfume = (data) =>
  fetch(BASE, {
    method: 'POST',
    headers: jsonHeaders(true),
    body: JSON.stringify(data),
  }).then(r => { if (!r.ok) throw new Error('Failed to create'); return r.json(); });

export const updatePerfume = (id, data) =>
  fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: jsonHeaders(true),
    body: JSON.stringify(data),
  }).then(r => { if (!r.ok) throw new Error('Failed to update'); return r.json(); });

export const deletePerfume = (id) =>
  fetch(`${BASE}/${id}`, {
    method: 'DELETE',
    headers: jsonHeaders(true),
  }).then(r => { if (!r.ok) throw new Error('Failed to delete'); return r.json(); });

export const fetchReviews = (perfumeId) =>
  fetch(`${BASE}/${perfumeId}/reviews`)
    .then(r => { if (!r.ok) throw new Error('Failed to fetch reviews'); return r.json(); });

export const createReview = (perfumeId, data) =>
  fetch(`${BASE}/${perfumeId}/reviews`, {
    method: 'POST',
    headers: jsonHeaders(true),
    body: JSON.stringify(data),
  }).then(r => { if (!r.ok) throw new Error('Failed to submit review'); return r.json(); });

export const loginUser = (data) =>
  fetch(`${AUTH_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(async r => {
    const json = await r.json();
    if (!r.ok) throw new Error(json.error || 'Login failed');
    return json;
  });

export const registerUser = (data) =>
  fetch(`${AUTH_BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(async r => {
    const json = await r.json();
    if (!r.ok) throw new Error(json.error || 'Registration failed');
    return json;
  });

export const fetchAdminStats = () =>
  fetch(`${ADMIN_BASE}/stats`, { headers: jsonHeaders(true) })
    .then(async r => {
      const json = await r.json();
      if (!r.ok) throw new Error(json.error || 'Failed to fetch stats');
      return json;
    });
