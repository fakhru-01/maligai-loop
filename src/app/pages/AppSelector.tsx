import React from 'react';
import { useNavigate } from "react-router-dom";
import { motion } from 'motion/react';
import { Smartphone, Store, Bike, LayoutDashboard, ShoppingBag, Info } from 'lucide-react';

export function AppSelector() {
  const navigate = useNavigate();

  const apps = [
    {
      id: 'customer',
      name: 'Customer App',
      nameTamil: 'வாடிக்கையாளர் ஆப்',
      description: 'Order groceries for your home',
      descriptionTamil: 'உங்கள் வீட்டிற்கு மளிகை',
      icon: Smartphone,
      color: 'from-maligai-maroon to-[#5A1529]',
      path: '/customer/splash'
    },
    {
      id: 'merchant',
      name: 'Merchant App',
      nameTamil: 'கடை ஆப்',
      description: 'Manage your store & orders',
      descriptionTamil: 'உங்கள் கடையை நிர்வகிக்கவும்',
      icon: Store,
      color: 'from-maligai-green to-[#1B5E20]',
      path: '/merchant/login'
    },
    {
      id: 'rider',
      name: 'Rider App',
      nameTamil: 'டெலிவரி பாய் ஆப்',
      description: 'Deliver orders & earn',
      descriptionTamil: 'டெலிவரி செய்து சம்பாதிக்கவும்',
      icon: Bike,
      color: 'from-maligai-yellow to-orange-400',
      path: '/rider/login'
    },
    {
      id: 'admin',
      name: 'Admin Dashboard',
      nameTamil: 'நிர்வாக பலகை',
      description: 'Manage entire ecosystem',
      descriptionTamil: 'முழு அமைப்பு மேலாண்மை',
      icon: LayoutDashboard,
      color: 'from-purple-600 to-blue-600',
      path: '/admin/login'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-maligai-offwhite to-maligai-yellow/20 flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center mb-12"
      >
        <div className="inline-block p-4 bg-white rounded-full shadow-maligai-lg mb-4">
          <ShoppingBag size={48} className="text-maligai-maroon" />
        </div>
        <h1 className="text-4xl text-maligai-maroon mb-2">Maligai Loop</h1>
        <p className="text-xl tamil-text text-gray-600">மலிகை லூப்</p>
        <p className="text-sm text-gray-500 mt-2">Select an app to continue</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-4xl">
        {apps.map((app, idx) => {
          const Icon = app.icon;
          return (
            <motion.button
              key={app.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(app.path)}
              className="relative overflow-hidden bg-white rounded-maligai-lg shadow-maligai-md hover:shadow-maligai-lg transition-all p-8"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${app.color} opacity-10 rounded-full -mr-16 -mt-16`}></div>
              
              <div className="relative">
                <div className={`inline-block p-4 bg-gradient-to-br ${app.color} rounded-maligai-lg mb-4`}>
                  <Icon size={32} className="text-white" />
                </div>
                <h2 className="text-xl text-maligai-maroon mb-1">{app.name}</h2>
                <p className="text-sm tamil-text text-gray-600 mb-3">{app.nameTamil}</p>
                <p className="text-sm text-gray-500">{app.description}</p>
                <p className="text-xs tamil-text text-gray-400 mt-1">{app.descriptionTamil}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <p className="text-center text-xs text-gray-500 mt-12">
        Ramanathapuram & Paramakudi • Tamil Nadu
      </p>
      
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={() => navigate('/demo-guide')}
        className="mt-6 text-sm text-maligai-maroon hover:underline flex items-center gap-2 mx-auto"
      >
        <Info size={16} />
        View Demo Guide
      </motion.button>
    </div>
  );
}