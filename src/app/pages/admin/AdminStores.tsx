import React from 'react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Store, 
  ToggleRight, 
  ToggleLeft, 
  Phone, 
  MapPin, 
  Star, 
  TrendingUp,
  IndianRupee
} from 'lucide-react';
import { AdminLayout } from './AdminLayout';


const mockStores = [
  {
    id: '1',
    name: 'Nachiyar Supermarket',
    nameTamil: 'நாச்சியார் சூப்பர்மார்க்கெட்',
    area: 'Near Bus Stand, Ramanathapuram',
    phone: '+91 98765 43210',
    rating: 4.8,
    todayOrders: 58,
    todayRevenue: 18500,
    isActive: true
  },
  {
    id: '2',
    name: 'Sri Murugan Stores',
    nameTamil: 'ஸ்ரீ முருகன் ஸ்டோர்ஸ்',
    area: 'Opposite Meenakshi Temple, Paramakudi',
    phone: '+91 98765 43211',
    rating: 4.6,
    todayOrders: 45,
    todayRevenue: 14200,
    isActive: true
  },
  {
    id: '3',
    name: 'Lakshmi Provisions',
    nameTamil: 'லட்சுமி பிராவிஷன்ஸ்',
    area: 'Main Road, Ramanathapuram',
    phone: '+91 98765 43212',
    rating: 4.7,
    todayOrders: 52,
    todayRevenue: 16800,
    isActive: true
  },
  {
    id: '4',
    name: 'Annai Provision Store',
    nameTamil: 'அன்னை பிராவிஷன் ஸ்டோர்',
    area: 'Near Government Hospital, Paramakudi',
    phone: '+91 98765 43213',
    rating: 4.5,
    todayOrders: 38,
    todayRevenue: 12100,
    isActive: false
  }
];

export function AdminStores() {
  const [stores, setStores] = useState(mockStores);

  const toggleStoreStatus = (storeId: string) => {
    setStores(prev => prev.map(s => 
      s.id === storeId ? { ...s, isActive: !s.isActive } : s
    ));
  };

  const activeStores = stores.filter(s => s.isActive).length;
  const totalOrders = stores.reduce((sum, s) => sum + s.todayOrders, 0);
  const totalRevenue = stores.reduce((sum, s) => sum + s.todayRevenue, 0);

  return (
    <AdminLayout activeTab="stores">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl text-maligai-maroon mb-1">Store Management</h1>
            <p className="text-sm text-gray-600 tamil-text">கடை மேலாண்மை</p>
          </div>
          <button className="px-4 py-2 bg-maligai-maroon text-white rounded-maligai text-sm hover:opacity-90 transition">
  + Add New Store
</button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <div className="flex items-center gap-3 mb-2">
              <Store size={24} className="text-maligai-maroon" />
              <span className="text-sm text-gray-600">Active Stores</span>
            </div>
            <p className="text-3xl text-maligai-maroon">{activeStores}</p>
          </div>

          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp size={24} className="text-blue-600" />
              <span className="text-sm text-gray-600">Total Orders Today</span>
            </div>
            <p className="text-3xl text-maligai-maroon">{totalOrders}</p>
          </div>

          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <div className="flex items-center gap-3 mb-2">
              <IndianRupee size={24} className="text-maligai-green" />
              <span className="text-sm text-gray-600">Revenue Today</span>
            </div>
            <p className="text-3xl text-maligai-green">₹{totalRevenue.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Stores Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {stores.map((store, idx) => (
            <motion.div
              key={store.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-maligai-lg shadow-maligai p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg text-maligai-maroon">{store.name}</h3>
                    <button onClick={() => toggleStoreStatus(store.id)}>
                      {store.isActive ? (
                        <ToggleRight size={32} className="text-maligai-green" />
                      ) : (
                        <ToggleLeft size={32} className="text-gray-300" />
                      )}
                    </button>
                  </div>
                  <p className="text-sm tamil-text text-gray-600 mb-3">{store.nameTamil}</p>
                  
                  <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-maligai-yellow fill-maligai-yellow" />
                      <span>{store.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone size={14} />
                      <span>{store.phone}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-1 text-xs text-gray-600">
                    <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                    <span>{store.area}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">
                <div className="bg-blue-50 rounded-maligai p-3">
                  <p className="text-xs text-gray-600 mb-1">Today's Orders</p>
                  <p className="text-xl text-maligai-maroon">{store.todayOrders}</p>
                </div>
                <div className="bg-green-50 rounded-maligai p-3">
                  <p className="text-xs text-gray-600 mb-1">Revenue</p>
                  <p className="text-xl text-maligai-green">₹{(store.todayRevenue / 1000).toFixed(1)}K</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
