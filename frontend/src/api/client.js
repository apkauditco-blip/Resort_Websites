import axios from 'axios';

// Base API configuration (Vite proxy redirects '/api' to 'http://localhost:5000/api' in development)
const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Auto-attaches Access Token to Authorization headers
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Seamless Automatic Refresh Token Flow on 401 Expired Access Token
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Check if error is 401 (Unauthorized) and request hasn't been retried yet
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) {
          // No refresh token, trigger logout / reject immediately
          return Promise.reject(error);
        }

        // Call silent refresh endpoint (using native axios to prevent loop interceptors)
        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
          refreshToken,
        });

        if (response.status === 200 && response.data.success) {
          const { accessToken } = response.data.data;
          
          // Save new access token
          localStorage.setItem('accessToken', accessToken);

          // Update headers and retry the original failed query
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return apiClient(originalRequest);
        }
      } catch (refreshError) {
        // Refresh token is expired or invalid - clear session storage and redirect
        console.error('Session expired. Revoking credentials.');
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');
        window.location.href = '/'; // Redirect to home/login
        return Promise.reject(refreshError);
      }
    }

    // Format consistent frontend exception messages
    const apiError = {
      message: error.response?.data?.message || 'Something went wrong. Please try again.',
      status: error.response?.status || 500,
      data: error.response?.data || null,
    };

    return Promise.reject(apiError);
  }
);

export default apiClient;
