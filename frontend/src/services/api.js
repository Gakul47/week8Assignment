import axios from 'axios';
import { getAccessToken, clearAccessToken } from './auth.js';

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/api', headers: { 'Content-Type': 'application/json' } });
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401 && !window.location.pathname.match(/^\/(login|signup)$/)) {
    clearAccessToken();
    localStorage.removeItem('todo_user');
    window.location.assign('/login');
  }
  return Promise.reject(error);
});
export default api;
