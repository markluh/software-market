'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Register from '../../components/Register';
import { useApp } from '../../context/AppContext';
import { User } from '../../types';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useApp();

  const handleRegister = async (newUser: Omit<User, 'id' | 'listings' | 'cart_items'>) => {
    await register(newUser.name!, newUser.email!, newUser.password!);
    router.push('/browse');
  };

  const handleCancel = () => {
    router.push('/');
  };

  const handleSwitchToLogin = () => {
    router.push('/login');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Register
        onRegister={handleRegister}
        onCancel={handleCancel}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </div>
  );
}
