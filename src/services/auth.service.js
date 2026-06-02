import apiClient from '../api/client';
import ENDPOINTS from '../api/endpoints';

class AuthService {
  async register(name, email, password) {
    const response = await apiClient.post(ENDPOINTS.AUTH.REGISTER, {
      name,
      email,
      password,
    });
    return response.data;
  }

  async login(email, password) {
    const response = await apiClient.post(ENDPOINTS.AUTH.LOGIN, {
      email,
      password,
    });
    if (response.data.success) {
      const { user, accessToken, refreshToken } = response.data.data;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify(user));
    }
    return response.data.data;
  }

  async logout() {
    const refreshToken = localStorage.getItem('refreshToken');
    try {
      await apiClient.post(ENDPOINTS.AUTH.LOGOUT, { refreshToken });
    } finally {
      // Always clear local storage even if API call fails
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
    }
  }

  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}

export default new AuthService();
