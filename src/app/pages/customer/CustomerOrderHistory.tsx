import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Package, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Header } from '../../components/Header';
import { CustomerBottomNav } from '../../components/CustomerBottomNav';

const mockOrderHistory = [
  {
    id: 'ORD240',
    storeName: 'Nachiyar Supermarket',
    storeNameTamil: 'நாச்சியார் சூப்பர்மார்க்கெட்',
    items: 5,
    total: 580,
    status: 'delivered',
    date: '2026-03-03',
    time: '7:30 PM'
  },
  {
    id: 'ORD235',
    storeName: 'Lakshmi Provisions',
    storeNameTamil: 'லட்சுமி பிராவிஷன்ஸ்',
    items: 3,
    total: 340,
    status: 'delivered',
    date: '2026-03-02',
    time: '6:15 PM'
  },
  {
    id: 'ORD228',
    storeName: 'Sri Murugan Stores',
    storeNameTamil: 'ஸ்ரீ முருகன் ஸ்டோர்ஸ்',
    items: 8,
    total: 920,
    status: 'delivered',
    date: '2026-03-01',
    time: '8:00 PM'
  },
  {
    id: 'ORD220',
    storeName: 'Nachiyar Supermarket',
    storeNameTamil: 'நாச்சியார் சூப்பர்மார்க்கெட்',
    items: 4,
    total: 450,
    status: 'cancelled',
    date: '2026-02-28',
    time: '5:45 PM'
  }
];

export function CustomerOrderHistory() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-maligai-offwhite pb-20">
      <Header title="Order History" titleTamil="ஆர்டர் வரலாறு" showBack />

      <div className="px-4 py-6">
        <div className="space-y-3">
          {mockOrderHistory.map((order, idx) => (
            <motion.button
              key={order.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => {}}
              className="w-full bg-white rounded-maligai-lg shadow-maligai p-4 hover:shadow-maligai-md transition-all text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-maligai-maroon mb-1">#{order.id}</h3>
                  <p className="text-sm text-gray-700">{order.storeName}</p>
                  <p className="text-xs tamil-text text-gray-600">{order.storeNameTamil}</p>
                </div>
                {order.status === 'delivered' ? (
                  <CheckCircle size={24} className="text-maligai-green" />
                ) : (
                  <XCircle size={24} className="text-red-500" />
                )}
              </div>

              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-600">{order.items} items</span>
                <span className="text-lg text-maligai-maroon">₹{order.total}</span>
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>{order.date} • {order.time}</span>
                </div>
                <span className={`px-2 py-1 rounded-full ${
                  order.status === 'delivered' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {order.status === 'delivered' ? 'Delivered' : 'Cancelled'}
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {mockOrderHistory.length === 0 && (
          <div className="text-center py-12">
            <Package size={60} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No orders yet</p>
            <p className="text-sm tamil-text text-gray-500">இன்னும் ஆர்டர்கள் இல்லை</p>
          </div>
        )}
      </div>
      
      <CustomerBottomNav />
    </div>
  );
}