import { apiClient } from './apiClient';

export const authApi = {
  async login(email, password) {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data || response;
  },

  async register(userData) {
    const response = await apiClient.post('/auth/register', userData);
    return response.data || response;
  },

  async getCurrentUser() {
    const response = await apiClient.get('/auth/me');
    return response.data || response;
  }
};
