import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 120000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Runs full investment research for a company name or ticker.
 */
export async function researchCompany(company) {
  const response = await api.post('/research', { company });
  return response.data;
}

/**
 * Health check against the backend.
 */
export async function checkHealth() {
  const response = await api.get('/health');
  return response.data;
}

export default api;
