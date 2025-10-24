'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useApp } from '../context/AppContext';
import Header from './Header';
import { View } from '../types';

const HeaderWrapper: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, cart, logout } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const getCurrentView = (): View => {
    switch (pathname) {
      case '/': return View.LANDING;
      case '/browse': return View.BROWSE;
      case '/sell': return View.SELL;
      case '/login': return View.LOGIN;
      case '/register': return View.REGISTER;
      case '/profile': return View.PROFILE;
      case '/cart': return View.CART;
      case '/checkout': return View.CHECKOUT;
      case '/wallet': return View.WALLET;
      default: return View.LANDING;
    }
  };

  const handleViewChange = (view: View) => {
    switch (view) {
      case View.LANDING:
        router.push('/');
        break;
      case View.BROWSE:
        router.push('/browse');
        break;
      case View.SELL:
        router.push('/sell');
        break;
      case View.LOGIN:
        router.push('/login');
        break;
      case View.REGISTER:
        router.push('/register');
        break;
      case View.PROFILE:
        router.push('/profile');
        break;
      case View.CART:
        router.push('/cart');
        break;
      case View.CHECKOUT:
        router.push('/checkout');
        break;
      case View.WALLET:
        router.push('/wallet');
        break;
      default:
        break;
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <Header
      currentView={getCurrentView()}
      setView={handleViewChange}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      currentUser={user}
      onLogout={handleLogout}
      cartItemCount={cart.length}
    />
  );
};

export default HeaderWrapper;
