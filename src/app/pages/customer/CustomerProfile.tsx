import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, MapPin, Phone, ChevronRight, History, Heart, LogOut, Languages } from 'lucide-react';
import { Header } from '../../components/Header';
import { CustomerBottomNav } from '../../components/CustomerBottomNav';

export function CustomerProfile() {
  const navigate = useNavigate();

  const menuItems = [
    { 
      id: 'orders', 
      icon: History, 
      label: 'Order History', 
      labelTamil: 'ஆர்டர் வரலாறு',
      path: '/customer/order-history'
    },
    { 
      id: 'addresses', 
      icon: MapPin, 
      label: 'My Addresses', 
      labelTamil: 'என் முகவரிகள்',
      path: '/customer/address-list'
    },
    { 
      id: 'parent-care', 
      icon: Heart, 
      label: 'Parent Care', 
      labelTamil: 'குடும்ப அக்கறை',
      path: '/customer/parent-care'
    },
    { 
      id: 'language', 
      icon: Languages, 
      label: 'Language', 
      labelTamil: 'மொழி',
      path: '/customer/language-select'
    }
  ];

  return (
    <div className="min-h-screen bg-maligai-offwhite pb-20">
      <Header title="Profile" titleTamil="சுயவிவரம்" showBack />

      <div className="px-4 py-6">
        {/* User Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white rounded-maligai-lg shadow-maligai p-6 mb-6"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-maligai-maroon text-white rounded-full flex items-center justify-center text-2xl">
              L
            </div>
            <div>
              <h2 className="text-xl text-maligai-maroon">Lakshmi</h2>
              <p className="text-sm text-gray-600">+91 98765 43210</p>
            </div>
          </div>
        </motion.div>

        {/* Menu Items */}
        <div className="space-y-3 mb-6">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => navigate(item.path)}
                className="w-full bg-white rounded-maligai-lg shadow-maligai p-4 hover:shadow-maligai-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-maligai-offwhite rounded-full">
                    <Icon size={20} className="text-maligai-maroon" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm text-gray-800">{item.label}</p>
                    <p className="text-xs tamil-text text-gray-600">{item.labelTamil}</p>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Logout */}
        <motion.button
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => navigate('/')}
          className="w-full bg-white rounded-maligai-lg shadow-maligai p-4 hover:shadow-maligai-md transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-50 rounded-full">
              <LogOut size={20} className="text-red-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-red-600">Logout</p>
              <p className="text-xs tamil-text text-gray-600">வெளியேறு</p>
            </div>
          </div>
        </motion.button>
      </div>
      
      <CustomerBottomNav />
    </div>
  );
}