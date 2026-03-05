import React from 'react';
import { motion } from 'motion/react';
import { Package, CheckCircle, Clock, IndianRupee } from 'lucide-react';
import { Header } from '../../components/Header';

const mockRiderHistory = [
  {
    id: 'ORD248',
    storeName: 'Nachiyar Supermarket',
    storeNameTamil: 'நாச்சியார் சூப்பர்மார்க்கெட்',
    customerArea: 'Ramanathapuram',
    distance: '2.5 km',
    earnings: 35,
    status: 'completed',
    date: '2026-03-04',
    time: '6:45 PM'
  },
  {
    id: 'ORD246',
    storeName: 'Lakshmi Provisions',
    storeNameTamil: 'லட்சுமி பிராவிஷன்ஸ்',
    customerArea: 'Near Temple',
    distance: '1.8 km',
    earnings: 35,
    status: 'completed',
    date: '2026-03-04',
    time: '5:30 PM'
  },
  {
    id: 'ORD242',
    storeName: 'Sri Murugan Stores',
    storeNameTamil: 'ஸ்ரீ முருகன் ஸ்டோர்ஸ்',
    customerArea: 'Paramakudi',
    distance: '3.2 km',
    earnings: 40,
    status: 'completed',
    date: '2026-03-04',
    time: '4:15 PM'
  }
];

export function RiderHistory() {
  const todayEarnings = mockRiderHistory.reduce((sum, order) => sum + order.earnings, 0);
  const todayOrders = mockRiderHistory.length;

  return (
    <div className="min-h-screen bg-maligai-offwhite">
      <Header title="Order History" titleTamil="ஆர்டர் வரலாறு" showBack />

      <div className="px-4 py-6">
        {/* Summary */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-maligai shadow-maligai p-4"
          >
            <IndianRupee size={20} className="text-maligai-green mb-2" />
            <p className="text-2xl text-maligai-maroon">₹{todayEarnings}</p>
            <p className="text-xs text-gray-600">Today's Earnings</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-maligai shadow-maligai p-4"
          >
            <Package size={20} className="text-blue-600 mb-2" />
            <p className="text-2xl text-maligai-maroon">{todayOrders}</p>
            <p className="text-xs text-gray-600">Completed</p>
          </motion.div>
        </div>

        {/* Orders List */}
        <div className="space-y-3">
          {mockRiderHistory.map((order, idx) => (
            <motion.div
              key={order.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-maligai-lg shadow-maligai p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-maligai-maroon mb-1">#{order.id}</h3>
                  <p className="text-sm text-gray-700">{order.storeName}</p>
                  <p className="text-xs tamil-text text-gray-600">{order.storeNameTamil}</p>
                </div>
                <CheckCircle size={24} className="text-maligai-green" />
              </div>

              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">{order.customerArea}</span>
                <span className="text-gray-600">{order.distance}</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock size={12} />
                  <span>{order.date} • {order.time}</span>
                </div>
                <span className="text-lg text-maligai-green">+₹{order.earnings}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
