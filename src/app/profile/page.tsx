'use client';

import React, { useState, useEffect } from 'react';
import ProfilePage from '../../components/ProfilePage';
import { useApp } from '../../context/AppContext';
import { Software, View } from '../../types';
import { userAPI } from '../../lib/api';

export default function ProfilePageWrapper() {
  const { user, cart, addToCart, logout } = useApp();
  const [listings, setListings] = useState<Software[]>([]);

  useEffect(() => {
    if (user) {
      loadListings();
    }
  }, [user]);

  const loadListings = async () => {
    if (!user) return;
    try {
      const response = await userAPI.getUserListings(user.id);
      setListings(response);
    } catch (error) {
      console.error('Failed to load listings:', error);
    }
  };

  const handleAddToCart = (software: Software) => {
    addToCart(software);
  };

  const handleDownloadFree = (software: Software) => {
    // Implement download logic
    console.log('Download free software:', software.name);
  };

  const handleSetView = (view: View) => {
    // Navigate to sell page
    window.location.href = '/sell';
  };

  const handleRemoveFromCart = (softwareId: number) => {
    // This function is not used in ProfilePage, but required by SoftwareCard
    console.log('Remove from cart:', softwareId);
  };

  if (!user) {
    return <div>Please log in to view your profile.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <ProfilePage
        user={user}
        listings={listings}
        setView={handleSetView}
        onAddToCart={handleAddToCart}
        cart={cart}
        onDownloadFree={handleDownloadFree}
      />
    </div>
  );
}
