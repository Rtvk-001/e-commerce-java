import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Product API
export const productAPI = {
  getAll: (params = {}) => api.get('/api/products', { params }),
  getById: (id) => api.get(`/api/products/${id}`),
  getByCategory: (category, params = {}) => api.get(`/api/products/category/${category}`, { params }),
  getFeatured: (params = {}) => api.get('/api/products/featured', { params }),
  search: (query, params = {}) => api.get('/api/products/search', { params: { q: query, ...params } }),
  getByPriceRange: (minPrice, maxPrice, params = {}) => 
    api.get('/api/products/price-range', { params: { minPrice, maxPrice, ...params } }),
  getByBrand: (brand) => api.get(`/api/products/brand/${brand}`),
  getAvailable: (params = {}) => api.get('/api/products/available', { params }),
  getCategories: () => api.get('/api/products/categories'),
  getBrands: () => api.get('/api/products/brands'),
};

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  register: (userData) => api.post('/api/auth/register', userData),
  test: () => api.get('/api/auth/test'),
};

// User API
export const userAPI = {
  getProfile: () => api.get('/api/users/profile'),
  updateProfile: (profileData) => api.put('/api/users/profile', profileData),
  getOrders: (params = {}) => api.get('/api/users/orders', { params }),
  getOrderById: (orderId) => api.get(`/api/users/orders/${orderId}`),
};

// Order API
export const orderAPI = {
  create: (orderData) => api.post('/api/orders', orderData),
  getAll: (params = {}) => api.get('/api/orders', { params }),
  getById: (orderId) => api.get(`/api/orders/${orderId}`),
  update: (orderId, orderData) => api.put(`/api/orders/${orderId}`, orderData),
  cancel: (orderId) => api.post(`/api/orders/${orderId}/cancel`),
};

// Cart API (if you want to persist cart on server)
export const cartAPI = {
  get: () => api.get('/api/cart'),
  addItem: (itemData) => api.post('/api/cart/items', itemData),
  updateItem: (itemId, itemData) => api.put(`/api/cart/items/${itemId}`, itemData),
  removeItem: (itemId) => api.delete(`/api/cart/items/${itemId}`),
  clear: () => api.delete('/api/cart'),
};

export default api; 