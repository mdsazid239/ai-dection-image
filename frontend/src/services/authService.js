import api from './api';

export const authService = {
  login: async (credentials) => {
    // Django typically expects 'username' and 'password'
    const response = await api.post('token/', credentials);
    return response.data; // Expecting { access: '...', refresh: '...' }
  },
  
  register: async (userData) => {
    const response = await api.post('register/', userData);
    return response.data;
  },
  
  getCurrentUser: async () => {
    const response = await api.get('users/me/');
    return response.data;
  }
};