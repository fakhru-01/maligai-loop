import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Package, IndianRupee, Clock, Wallet, ChevronRight, TrendingUp, Store } from 'lucide-react';
import { Header } from '../../components/Header';

export function MerchantDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    todayOrders: 23,
    earnings: 12450,
    pending: 5,
    codPending: 3200
  });

  const menuItems = [
    { 
      id: 'orders', 
      icon: Package, 
      label: 'New Orders', 
      labelTamil: 'புதிய ஆர்டர்கள்',
      count: stats.pending,
      color: 'bg-orange-500',
      path: '/merchant/orders'
    },
    { 
      id: 'inventory', 
      icon: Store, 
      label: 'Inventory', 
      labelTamil: 'சரக்கு பட்டியல்',
      color: 'bg-blue-500',
      path: '/merchant/inventory'
    },
    { 
      id: 'earnings', 
      icon: TrendingUp, 
      label: 'Earnings Report', 
      labelTamil: 'வருமானம்',
      color: 'bg-green-500',
      path: '/merchant/earnings'
    }
  ];

  return (
    <div className="min-h-screen bg-maligai-offwhite">
      <Header 
        title="Nachiyar Supermarket" 
        titleTamil="நாச்சியார் சூப்பர்மார்க்கெட்"
      />

      <div className="px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <Package size={20} className="text-maligai-maroon" />
              <span className="text-xs text-gray-600">Today</span>
            </div>
            <p className="text-2xl text-maligai-maroon">{stats.todayOrders}</p>
            <p className="text-xs tamil-text text-gray-600">இன்றைய ஆர்டர்கள்</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <IndianRupee size={20} className="text-maligai-green" />
              <span className="text-xs text-gray-600">Earnings</span>
            </div>
            <p className="text-2xl text-maligai-green">₹{stats.earnings}</p>
            <p className="text-xs tamil-text text-gray-600">இன்றைய வருமானம்</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <Clock size={20} className="text-orange-500" />
              <span className="text-xs text-gray-600">Pending</span>
            </div>
            <p className="text-2xl text-orange-500">{stats.pending}</p>
            <p className="text-xs tamil-text text-gray-600">நிலுவையில்</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <Wallet size={20} className="text-blue-500" />
              <span className="text-xs text-gray-600">COD Pending</span>
            </div>
            <p className="text-2xl text-blue-500">₹{stats.codPending}</p>
            <p className="text-xs tamil-text text-gray-600">COD நிலுவை</p>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.4 + (idx * 0.1) }}
                onClick={() => navigate(item.path)}
                className="w-full bg-white rounded-maligai-lg shadow-maligai p-4 hover:shadow-maligai-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`${item.color} p-3 rounded-maligai text-white`}>
                    <Icon size={24} />
                  </div>
                  <div className="flex-1 text-left">
                    <h3 className="text-maligai-maroon">{item.label}</h3>
                    <p className="text-sm tamil-text text-gray-600">{item.labelTamil}</p>
                  </div>
                  {item.count !== undefined && (
                    <div className="px-3 py-1 bg-orange-500 text-white text-sm rounded-full">
                      {item.count}
                    </div>
                  )}
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
