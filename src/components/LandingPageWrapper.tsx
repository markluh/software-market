'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import LandingPage from './LandingPage';
import { View } from '../types';

const LandingPageWrapper: React.FC = () => {
  const router = useRouter();

  const handleViewChange = (view: View) => {
    switch (view) {
      case View.BROWSE:
        router.push('/browse');
        break;
      default:
        break;
    }
  };

  return <LandingPage setView={handleViewChange} />;
};

export default LandingPageWrapper;
