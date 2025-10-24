import axios from 'axios';
import { Software, User, CartItem, Wallet, Transaction, NewsArticle } from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add JWT token to requests if available (skip for auth endpoints)
api.interceptors.request.use((config: any) => {
  const token = localStorage.getItem('access_token');
  if (token && !config.url?.includes('/auth/')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (name: string, password: string) => {
    const response = await api.post('/auth/login', { name, password });
    return response.data;
  },
  register: async (name: string, email: string, password: string) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },
};

// Software API
export const softwareAPI = {
  getAll: async (params?: { page?: number; per_page?: number; category?: string; search?: string }) => {
    const response = await api.get('/software/', { params });
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/software/${id}/`);
    return response.data;
  },
  create: async (data: { name: string; description: string; price: number; category: string; imageUrl: string; keywords?: string }) => {
    const response = await api.post('/software/', data);
    return response.data;
  },
};

// User API
export const userAPI = {
  getProfile: async () => {
    const response = await api.get('/users/profile');
    return response.data;
  },
  getUserListings: async (id: number) => {
    const response = await api.get(`/users/${id}/listings`);
    return response.data;
  },
  updateProfile: async (data: Partial<User>) => {
    const response = await api.put('/users/profile/', data);
    return response.data;
  },
  getCart: async () => {
    const response = await api.get('/users/cart');
    return response.data;
  },
  addToCart: async (softwareId: number) => {
    const response = await api.post('/users/cart', { software_id: softwareId });
    return response.data;
  },
  clearCart: async () => {
    const response = await api.delete('/users/cart');
    return response.data;
  },
};

// Checkout API
export const checkoutAPI = {
  checkout: async (paymentMethod: string) => {
    const response = await api.post('/checkout/', { paymentMethod });
    return response.data;
  },
};

// AI API
export const aiAPI = {
  generateDescription: async (softwareName: string, keywords: string) => {
    const response = await api.post('/ai/generate-description/', { softwareName, keywords });
    return response.data;
  },
};

// News API
export const newsAPI = {
  getAll: async (params?: { page?: number; per_page?: number }) => {
    const response = await api.get('/news', { params });
    return response.data;
  },
  getById: async (id: number) => {
    const response = await api.get(`/news/${id}`);
    return response.data;
  },
};

// Wallet API (assuming backend has these endpoints)
export const walletAPI = {
  getWallet: async () => {
    const response = await api.get('/users/wallet');
    return response.data;
  },
  deposit: async (amount: number) => {
    const response = await api.post('/users/wallet/deposit', { amount });
    return response.data;
  },
  withdraw: async (amount: number) => {
    const response = await api.post('/users/wallet/withdraw', { amount });
    return response.data;
  },
};

export default api;
