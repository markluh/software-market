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
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [isDepositing, setIsDepositing] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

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

  const handleDeposit = async () => {
    const amount = parseFloat(depositAmount);
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    setIsDepositing(true);
    try {
      await walletAPI.deposit(amount);
      setDepositAmount('');
      // Refresh wallet data
      const response = await walletAPI.getWallet();
      setWallet(response);
      alert('Deposit successful!');
    } catch (error: any) {
      console.error('Deposit failed:', error);
      if (error.response?.status === 401) {
        alert('Session expired. Please log in again.');
      } else {
        alert('Deposit failed. Please try again.');
      }
    } finally {
      setIsDepositing(false);
    }
  };

  const handleWithdraw = async () => {
    const amount = parseFloat(withdrawAmount);
    if (!amount || amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
    if (amount > wallet.balance) {
      alert('Insufficient balance');
      return;
    }
    setIsWithdrawing(true);
    try {
      await walletAPI.withdraw(amount);
      setWithdrawAmount('');
      // Refresh wallet data
      const response = await walletAPI.getWallet();
      setWallet(response);
      alert('Withdrawal successful!');
    } catch (error: any) {
      console.error('Withdrawal failed:', error);
      if (error.response?.status === 401) {
        alert('Session expired. Please log in again.');
      } else {
        alert('Withdrawal failed. Please try again.');
      }
    } finally {
      setIsWithdrawing(false);
    }
  };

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

      {/* Deposit/Withdraw Section */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-xl mb-8">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Manage Funds</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Deposit */}
          <div>
            <label htmlFor="deposit" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Deposit Amount</label>
            <div className="flex space-x-2">
              <input
                type="number"
                id="deposit"
                value={depositAmount}
                onChange={(e) => setDepositAmount(e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                className="flex-grow px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              <Button
                onClick={handleDeposit}
                disabled={isDepositing}
                variant="success"
              >
                {isDepositing ? 'Depositing...' : 'Deposit'}
              </Button>
            </div>
          </div>

          {/* Withdraw */}
          <div>
            <label htmlFor="withdraw" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Withdraw Amount</label>
            <div className="flex space-x-2">
              <input
                type="number"
                id="withdraw"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                max={wallet.balance}
                className="flex-grow px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              <Button
                onClick={handleWithdraw}
                disabled={isWithdrawing}
                variant="danger"
              >
                {isWithdrawing ? 'Withdrawing...' : 'Withdraw'}
              </Button>
            </div>
          </div>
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
