import axios from 'axios';
import { storage } from '../utils/storage';

// Base configuration pointing to your Django backend
const API_BASE_URL = 'http://127.0.0.1:8000/api/'; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Attach JWT token if it exists in local storage
api.interceptors.request.use(
  (config) => {
    const user = storage.get('user');
    if (user && user.access) {
      config.headers.Authorization = `Bearer ${user.access}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle global errors (e.g., token expiration)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // If error is 401 (Unauthorized) and we haven't retried yet, you can handle token refresh here
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // Optional: Insert refresh token logic here if your Django SimpleJWT setup uses it
    }
    return Promise.reject(error);
  }
);

export default api;