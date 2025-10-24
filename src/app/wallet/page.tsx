'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '../../context/AppContext';
import { walletAPI } from '../../lib/api';
import { Wallet, Transaction } from '../../types';
import Button from '../../components/Button';

const WalletPage: React.FC = () => {
  const { user } = useApp();
  const router = useRouter();
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      router.push('/login');
      return;
    }

    const fetchWallet = async () => {
      try {
        const response = await walletAPI.getWallet();
        setWallet(response);
      } catch (error) {
        console.error('Failed to fetch wallet:', error);
        setWallet(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWallet();
  }, [user, router]);

  if (loading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (!wallet) {
    return <div className="flex justify-center items-center min-h-screen">Failed to load wallet</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">My Wallet</h1>

      {/* Balance Card */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-xl mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Current Balance</h2>
        <div className="text-3xl font-bold text-green-600 dark:text-green-400">
          ${wallet.balance.toFixed(2)}
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-xl">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Transaction History</h2>
        {wallet.transactions.length > 0 ? (
          <div className="space-y-4">
            {wallet.transactions.map((transaction: Transaction) => (
              <div key={transaction.id} className="flex justify-between items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">{transaction.description}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(transaction.date).toLocaleDateString()}
                  </p>
                </div>
                <div className={`font-semibold ${
                  transaction.amount > 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.amount > 0 ? '+' : ''}${transaction.amount.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No transactions yet</p>
        )}
      </div>
    </div>
  );
};

export default WalletPage;
