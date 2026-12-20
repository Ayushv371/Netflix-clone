import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token automatically to outgoing requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('netflix_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authAPI = {
  register: (payload) => api.post('/auth/register', payload),
  login: (payload) => api.post('/auth/login', payload),
  me: () => api.get('/auth/me'),
  updateProfile: (payload) => api.put('/auth/profile', payload),
};

// Movie endpoints
export const moviesAPI = {
  getAll: (params = {}) => api.get('/movies', { params }),
  getFeatured: () => api.get('/movies/featured'),
  getTrending: () => api.get('/movies/trending'),
  getGenres: () => api.get('/movies/genres'),
  getById: (id) => api.get(`/movies/${id}`),
  create: (payload) => api.post('/movies', payload),
  update: (id, payload) => api.put(`/movies/${id}`, payload),
  remove: (id) => api.delete(`/movies/${id}`),
};

// Watchlist endpoints
export const watchlistAPI = {
  getAll: () => api.get('/watchlist'),
  add: (movieId) => api.post(`/watchlist/${movieId}`),
  remove: (movieId) => api.delete(`/watchlist/${movieId}`),
};

export default api;
