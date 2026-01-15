import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

console.log('API Base URL:', API_BASE_URL);

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Add token to requests
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log(`[API] ${config.method.toUpperCase()} ${config.url}`);
  return config;
}, (error) => {
  console.error('[API] Request error:', error);
  return Promise.reject(error);
});

// Handle response errors
axiosInstance.interceptors.response.use(
  (response) => {
    console.log(`[API] Response:`, response.status, response.data);
    return response;
  },
  (error) => {
    let errorMessage = 'Network error. Please check if the backend API is running.';
    
    if (error.response) {
      // Server responded with error status
      errorMessage = error.response.data?.message || `Error: ${error.response.status} ${error.response.statusText}`;
      
      if (error.response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('authToken');
        window.location.href = '/login';
      }
    } else if (error.request) {
      // Request made but no response
      errorMessage = `No response from server at ${API_BASE_URL}. Make sure the backend API is running.`;
      console.error('[API] No response:', error.request);
    } else {
      // Error in request setup
      errorMessage = error.message || 'Failed to connect to API';
    }
    
    console.error('[API] Error:', errorMessage);
    error.userMessage = errorMessage;
    return Promise.reject(error);
  }
);

export default axiosInstance;
