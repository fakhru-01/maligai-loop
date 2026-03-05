import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Wallet, IndianRupee, TrendingUp, AlertCircle, ArrowRight } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';

export function RiderWallet() {
  const navigate = useNavigate();

  const walletData = {
    totalEarnings: 5600,
    codCollected: 2400,
    commissionOwed: 850,
    availableBalance: 4750,
    isLocked: false
  };

  const transactions = [
    { id: 't1', type: 'earning', order: 'ORD123', amount: 35, time: '10 mins ago' },
    { id: 't2', type: 'earning', order: 'ORD122', amount: 35, time: '25 mins ago' },
    { id: 't3', type: 'cod', order: 'ORD121', amount: 450, time: '1 hour ago' },
    { id: 't4', type: 'earning', order: 'ORD120', amount: 40, time: '2 hours ago' }
  ];

  return (
    <div className="min-h-screen bg-maligai-offwhite">
      <Header title="Wallet" titleTamil="பணப்பை" showBack />

      <div className="px-4 py-6">
        {/* Balance Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-gradient-to-br from-maligai-maroon to-[#5A1529] text-white rounded-maligai-lg shadow-maligai-lg p-6 mb-6"
        >
          <p className="text-sm opacity-75 mb-2">Available Balance</p>
          <div className="flex items-baseline gap-2 mb-4">
            <IndianRupee size={32} />
            <span className="text-4xl">{walletData.availableBalance}</span>
          </div>
          <div className="flex items-center justify-between text-sm pt-4 border-t border-white/20">
            <span className="opacity-75">Total Earnings</span>
            <span>₹{walletData.totalEarnings}</span>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white rounded-maligai shadow-maligai p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={18} className="text-maligai-green" />
              <span className="text-xs text-gray-600">This Week</span>
            </div>
            <p className="text-2xl text-maligai-maroon">₹{walletData.totalEarnings}</p>
            <p className="text-xs tamil-text text-gray-600">இந்த வாரம்</p>
          </div>

          <div className="bg-white rounded-maligai shadow-maligai p-4">
            <div className="flex items-center gap-2 mb-2">
              <Wallet size={18} className="text-orange-500" />
              <span className="text-xs text-gray-600">COD</span>
            </div>
            <p className="text-2xl text-maligai-maroon">₹{walletData.codCollected}</p>
            <p className="text-xs tamil-text text-gray-600">வசூலித்தது</p>
          </div>
        </div>

        {/* Commission Alert */}
        {walletData.commissionOwed > 0 && (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={`rounded-maligai-lg shadow-maligai p-4 mb-6 ${
              walletData.commissionOwed > 1000
                ? 'bg-red-50 border-2 border-red-300'
                : 'bg-orange-50 border-2 border-orange-300'
            }`}
          >
            <div className="flex items-start gap-3">
              <AlertCircle size={24} className={walletData.commissionOwed > 1000 ? 'text-red-600' : 'text-orange-600'} />
              <div className="flex-1">
                <h3 className={`mb-1 ${walletData.commissionOwed > 1000 ? 'text-red-700' : 'text-orange-700'}`}>
                  Commission Owed: ₹{walletData.commissionOwed}
                </h3>
                <p className="text-sm text-gray-700 tamil-text mb-3">
                  கமிஷன் செலுத்த வேண்டியது
                </p>
                {walletData.commissionOwed > 1000 && (
                  <p className="text-xs text-red-600 mb-2">
                    ⚠️ Account will be locked if balance exceeds ₹1000
                  </p>
                )}
                <Button
                  variant={walletData.commissionOwed > 1000 ? 'primary' : 'secondary'}
                  size="sm"
                >
                  Pay Balance Now
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Transactions */}
        <div className="bg-white rounded-maligai-lg shadow-maligai p-4">
          <h3 className="text-maligai-maroon mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {transactions.map((txn, idx) => (
              <motion.div
                key={txn.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center justify-between pb-3 border-b border-gray-100 last:border-0"
              >
                <div>
                  <p className="text-sm text-gray-800">
                    {txn.type === 'earning' ? 'Delivery' : 'COD Collected'}
                  </p>
                  <p className="text-xs text-gray-500">{txn.order} • {txn.time}</p>
                </div>
                <span className={`text-sm ${
                  txn.type === 'earning' ? 'text-maligai-green' : 'text-blue-600'
                }`}>
                  {txn.type === 'earning' ? '+' : ''}₹{txn.amount}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
