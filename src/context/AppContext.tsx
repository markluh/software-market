'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Software, View } from '../types';
import { authAPI, userAPI, walletAPI } from '../lib/api';

interface AppContextType {
  user: User | null;
  cart: Software[];
  login: (name: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addToCart: (software: Software) => void;
  removeFromCart: (softwareId: number) => void;
  clearCart: () => void;
  loadUserData: () => Promise<void>;
  loadCart: () => Promise<void>;
  updateUser: (updatedUser: User) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<Software[]>([]);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      loadUserData();
      loadCart();
    }
  }, []);

  const login = async (name: string, password: string): Promise<boolean> => {
    try {
      const response = await authAPI.login(name, password);
      localStorage.setItem('access_token', response.access_token);
      setUser(response.user);
      await loadCart();
      return true;
    } catch (error) {
      console.error('Login failed:', error);
      return false;
    }
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      const response = await authAPI.register(name, email, password);
      localStorage.setItem('access_token', response.access_token);
      setUser(response.user);
      return true;
    } catch (error) {
      console.error('Registration failed:', error);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    setUser(null);
    setCart([]);
  };

  const loadUserData = async () => {
    try {
      const response = await userAPI.getProfile();
      setUser(response);
    } catch (error) {
      console.error('Failed to load user data:', error);
      logout();
    }
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const loadCart = async () => {
    try {
      const response = await userAPI.getCart();
      setCart(response);
    } catch (error) {
      console.error('Failed to load cart:', error);
    }
  };

  const addToCart = async (software: Software) => {
    if (!user) {
      console.error('User not logged in');
      return;
    }
    try {
      await userAPI.addToCart(software.id);
      setCart(prev => [...prev, software]);
    } catch (error: any) {
      console.error('Failed to add to cart:', error);
      if (error.response?.status === 401) {
        // Token might be expired, logout user
        logout();
      }
    }
  };

  const removeFromCart = (softwareId: number) => {
    setCart(prev => prev.filter(item => item.id !== softwareId));
  };

  const clearCart = async () => {
    try {
      await userAPI.clearCart();
      setCart([]);
    } catch (error) {
      console.error('Failed to clear cart:', error);
    }
  };

  const value: AppContextType = {
    user,
    cart,
    login,
    register,
    logout,
    addToCart,
    removeFromCart,
    clearCart,
    loadUserData,
    loadCart,
    updateUser,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
