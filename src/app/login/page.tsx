'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Login from '../../components/Login';
import { useApp } from '../../context/AppContext';
import { View } from '../../types';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();
  const [error, setError] = useState('');

  const handleLogin = async (name: string, password: string) => {
    await login(name, password);
    router.push('/browse');
  };

  const handleCancel = () => {
    router.push('/');
  };

  const handleSwitchToRegister = () => {
    router.push('/register');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Login
        onLogin={handleLogin}
        onCancel={handleCancel}
        onSwitchToRegister={handleSwitchToRegister}
      />
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </div>
  );
}
