import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 6000,
});

export async function fetchProjects(category = 'All') {
  const params = category && category !== 'All' ? { category } : {};
  const { data } = await api.get('/projects', { params });
  return data;
}

export async function submitContactMessage(payload) {
  const { data } = await api.post('/contact', payload);
  return data;
}

export default api;
