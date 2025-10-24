'use client';

import React from 'react';
import SellSoftwareForm from '../../components/SellSoftwareForm';
import { useApp } from '../../context/AppContext';
import { softwareAPI } from '../../lib/api';

export default function SellPage() {
  const { user } = useApp();

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-400">You must be logged in to sell software.</p>
        </div>
      </div>
    );
  }

  const handleAddSoftware = async (software: any) => {
    try {
      await softwareAPI.create(software);
      alert('Software listed successfully!');
      // Optionally, redirect or refresh
    } catch (error: any) {
      console.error('Failed to list software:', error);
      if (error.response?.status === 401) {
        alert('Session expired. Please log in again.');
        // Optionally, logout or redirect to login
      } else {
        alert('Failed to list software. Please try again.');
      }
    }
  };

  const handleSwitchToBrowse = () => {
    window.location.href = '/browse';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <SellSoftwareForm onAddSoftware={handleAddSoftware} onSwitchToBrowse={handleSwitchToBrowse} />
    </div>
  );
}
