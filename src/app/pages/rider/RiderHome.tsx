import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Bike, IndianRupee, Package, ToggleLeft, ToggleRight, Navigation, Clock, AlertCircle, X } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';

interface NewOrderPing {
  id: string;
  storeName: string;
  storeNameTamil: string;
  distance: string;
  earnings: number;
  items: number;
  countdown: number;
}

export function RiderHome() {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(false);
  const [newOrderPing, setNewOrderPing] = useState<NewOrderPing | null>(null);
  const [countdown, setCountdown] = useState(20);

  useEffect(() => {
    // Simulate new order ping after going online
    if (isOnline && !newOrderPing) {
      const timer = setTimeout(() => {
        setNewOrderPing({
          id: 'ORD001',
          storeName: 'Nachiyar Supermarket',
          storeNameTamil: 'நாச்சியார் சூப்பர்மார்க்கெட்',
          distance: '0.8 km',
          earnings: 35,
          items: 3,
          countdown: 20
        });
        setCountdown(20);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isOnline, newOrderPing]);

  useEffect(() => {
    if (newOrderPing && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (newOrderPing && countdown === 0) {
      setNewOrderPing(null);
    }
  }, [newOrderPing, countdown]);

  const handleAcceptOrder = () => {
    setNewOrderPing(null);
    navigate('/rider/pickup');
  };

  const handleRejectOrder = () => {
    setNewOrderPing(null);
  };

  const stats = {
    todayEarnings: 420,
    ordersCompleted: 12,
    currentOrders: 0
  };

  return (
    <div className="min-h-screen bg-maligai-offwhite">
      <Header title="Rider Dashboard" titleTamil="டெலிவரி பாய்" />

      <div className="px-4 py-6">
        {/* Online/Offline Toggle */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-maligai-lg shadow-maligai-md p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl text-maligai-maroon mb-1">
                {isOnline ? 'You are Online' : 'You are Offline'}
              </h2>
              <p className="text-sm tamil-text text-gray-600">
                {isOnline ? 'ஆன்லைனில் உள்ளீர்கள்' : 'ஆஃப்லைனில் உள்ளீர்கள்'}
              </p>
            </div>
            <button
              onClick={() => setIsOnline(!isOnline)}
              className="transform transition-transform active:scale-95"
            >
              {isOnline ? (
                <ToggleRight size={60} className="text-maligai-green" />
              ) : (
                <ToggleLeft size={60} className="text-gray-300" />
              )}
            </button>
          </div>
          
          {isOnline && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="pt-4 border-t border-gray-200"
            >
              <p className="text-sm text-maligai-green flex items-center gap-2">
                <span className="w-2 h-2 bg-maligai-green rounded-full animate-pulse"></span>
                Waiting for orders...
              </p>
            </motion.div>
          )}
        </motion.div>

        {/* Today's Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-maligai shadow-maligai p-4">
            <IndianRupee size={20} className="text-maligai-green mb-2" />
            <p className="text-xl text-maligai-maroon">₹{stats.todayEarnings}</p>
            <p className="text-xs text-gray-600">Today</p>
          </div>
          <div className="bg-white rounded-maligai shadow-maligai p-4">
            <Package size={20} className="text-blue-500 mb-2" />
            <p className="text-xl text-maligai-maroon">{stats.ordersCompleted}</p>
            <p className="text-xs text-gray-600">Orders</p>
          </div>
          <div className="bg-white rounded-maligai shadow-maligai p-4">
            <Bike size={20} className="text-orange-500 mb-2" />
            <p className="text-xl text-maligai-maroon">{stats.currentOrders}</p>
            <p className="text-xs text-gray-600">Active</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/rider/wallet')}
            className="w-full bg-white rounded-maligai-lg shadow-maligai p-4 hover:shadow-maligai-md transition-all text-left flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-maligai-yellow rounded-full">
                <IndianRupee size={24} className="text-maligai-maroon" />
              </div>
              <div>
                <h3 className="text-maligai-maroon">Wallet & Earnings</h3>
                <p className="text-sm tamil-text text-gray-600">பணப்பை</p>
              </div>
            </div>
            <span className="text-maligai-maroon">→</span>
          </button>

          <button
            onClick={() => navigate('/rider/history')}
            className="w-full bg-white rounded-maligai-lg shadow-maligai p-4 hover:shadow-maligai-md transition-all text-left flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 rounded-full">
                <Clock size={24} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-maligai-maroon">Order History</h3>
                <p className="text-sm tamil-text text-gray-600">ஆர்டர் வரலாறு</p>
              </div>
            </div>
            <span className="text-maligai-maroon">→</span>
          </button>
        </div>
      </div>

      {/* New Order Ping Modal */}
      <AnimatePresence>
        {newOrderPing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) handleRejectOrder();
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-maligai-lg shadow-maligai-lg p-6 w-full max-w-md relative"
            >
              <button
                onClick={handleRejectOrder}
                className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-6">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="inline-block p-4 bg-maligai-yellow rounded-full mb-4"
                >
                  <Package size={40} className="text-maligai-maroon" />
                </motion.div>
                <h2 className="text-2xl text-maligai-maroon mb-2">New Order!</h2>
                <p className="tamil-text text-lg text-gray-600">புதிய ஆர்டர்!</p>
              </div>

              <div className="bg-maligai-offwhite rounded-maligai p-4 mb-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Store</span>
                  <div className="text-right">
                    <p className="text-sm text-maligai-maroon">{newOrderPing.storeName}</p>
                    <p className="text-xs tamil-text text-gray-600">{newOrderPing.storeNameTamil}</p>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Distance</span>
                  <span className="text-sm text-maligai-maroon">{newOrderPing.distance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Items</span>
                  <span className="text-sm text-maligai-maroon">{newOrderPing.items} items</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-gray-300">
                  <span className="text-sm text-gray-600">You'll earn</span>
                  <span className="text-2xl text-maligai-green">₹{newOrderPing.earnings}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 mb-6 text-orange-500">
                <Clock size={20} />
                <span className="text-lg">{countdown}s</span>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={handleRejectOrder}
                  variant="outline"
                  className="flex-1"
                >
                  Reject
                </Button>
                <Button
                  onClick={handleAcceptOrder}
                  className="flex-1"
                  size="lg"
                >
                  Accept Order
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
