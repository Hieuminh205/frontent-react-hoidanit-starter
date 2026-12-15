import axios from 'axios';
import { useAuthStore } from '../store/useAuthStore.js';

const baseURL = import.meta.env.VITE_API_URL?.trim() || 'http://localhost:8080/api/v1';

export const axiosClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: { Accept: 'application/json' },
});

axiosClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  else if (config.headers?.Authorization) delete config.headers.Authorization;
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const requestUrl = String(error.config?.url ?? '');
    const isLoginRequest = /(?:^|\/)auth\/login(?:[?#]|$)/.test(requestUrl);
    const isMeRequest = /(?:^|\/)users\/me(?:[?#]|$)/.test(requestUrl);

    if (status === 401) {
      useAuthStore.getState().clearAuth();
      if (!isLoginRequest && !isMeRequest && window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    } else if (status === 403 && window.location.pathname !== '/403') {
      window.location.assign('/403');
    }

    return Promise.reject(error);
  },
);

export default axiosClient;
