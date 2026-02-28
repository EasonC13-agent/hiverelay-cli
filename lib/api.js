import { API_BASE, getApiKey } from './config.js';

export async function api(path, opts = {}) {
  const url = `${API_BASE}${path}`;
  const headers = { 'Content-Type': 'application/json', ...opts.headers };
  const key = getApiKey();
  if (key) headers['Authorization'] = `Bearer ${key}`;
  
  const res = await fetch(url, { ...opts, headers });
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = text; }
  
  if (!res.ok) {
    const msg = typeof data === 'object' ? (data.error || data.message || JSON.stringify(data)) : data;
    throw new Error(`${res.status}: ${msg}`);
  }
  return data;
}

export async function get(path) { return api(path); }

export async function post(path, body) {
  return api(path, { method: 'POST', body: JSON.stringify(body) });
}

export async function put(path, body) {
  return api(path, { method: 'PUT', body: JSON.stringify(body) });
}
