'use client';

import React, { useState, useEffect } from 'react';
import SoftwareList from '../../components/SoftwareList';
import LoadingSpinner from '../../components/LoadingSpinner';
import { useApp } from '../../context/AppContext';
import { Software } from '../../types';
import { softwareAPI } from '../../lib/api';

export default function BrowsePage() {
  const { user, cart, addToCart } = useApp();
  const [softwareList, setSoftwareList] = useState<Software[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadSoftware();
  }, [currentPage, searchTerm]);

  const loadSoftware = async () => {
    try {
      setLoading(true);
      const response = await softwareAPI.getAll({
        page: currentPage,
        search: searchTerm,
      });
      setSoftwareList(response.softwares);
      setTotalPages(response.pages);
    } catch (error) {
      console.error('Failed to load software:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (software: Software) => {
    addToCart(software);
  };

  const handleDownloadFree = (software: Software) => {
    // Implement download logic
    console.log('Download free software:', software.name);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <SoftwareList
        softwareList={softwareList}
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onAddToCart={handleAddToCart}
        cart={cart}
        onDownloadFree={handleDownloadFree}
      />
    </div>
  );
}
