import React from 'react';
import { motion } from 'motion/react';
import { MapPin, TrendingUp } from 'lucide-react';
import { AdminLayout } from './AdminLayout';

export function AdminHeatMap() {
  const hotspots = [
    { area: 'Bus Stand Area', orders: 68, percentage: 28, color: 'from-red-500 to-orange-500' },
    { area: 'Temple Area', orders: 52, percentage: 21, color: 'from-orange-500 to-yellow-500' },
    { area: 'Main Road', orders: 45, percentage: 18, color: 'from-yellow-500 to-green-500' },
    { area: 'Government Hospital', orders: 38, percentage: 15, color: 'from-green-500 to-blue-500' },
    { area: 'Gandhi Nagar', orders: 28, percentage: 11, color: 'from-blue-500 to-purple-500' },
    { area: 'Other Areas', orders: 17, percentage: 7, color: 'from-purple-500 to-pink-500' }
  ];

  return (
    <AdminLayout activeTab="heatmap">
      <div className="p-6">
        <div className="mb-6">
          <h1 className="text-2xl text-maligai-maroon mb-1">Order Heat Map</h1>
          <p className="text-sm text-gray-600 tamil-text">ஆர்டர் வெப்ப வரைபடம்</p>
          <p className="text-sm text-gray-500 mt-1">Today's order distribution by area</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Visual Heat Map */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <h3 className="text-maligai-maroon mb-4">Order Density Map</h3>
            <div className="relative h-96 bg-gradient-to-br from-gray-50 to-gray-100 rounded-maligai overflow-hidden">
              {/* Mock heat zones */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-[30%] left-[40%] w-32 h-32 bg-gradient-to-br from-red-500/40 to-orange-500/40 rounded-full blur-2xl"
              ></motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
                className="absolute top-[50%] right-[30%] w-24 h-24 bg-gradient-to-br from-orange-500/30 to-yellow-500/30 rounded-full blur-xl"
              ></motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-[20%] left-[20%] w-20 h-20 bg-gradient-to-br from-yellow-500/20 to-green-500/20 rounded-full blur-lg"
              ></motion.div>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center bg-white/80 backdrop-blur-sm p-4 rounded-maligai">
                  <TrendingUp size={40} className="text-maligai-maroon mx-auto mb-2" />
                  <p className="text-sm text-gray-700">Bus Stand Area</p>
                  <p className="text-xs text-gray-500">Highest orders: 68</p>
                </div>
              </div>
            </div>
          </div>

          {/* Area Stats */}
          <div className="space-y-3">
            {hotspots.map((spot, idx) => (
              <motion.div
                key={spot.area}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-maligai-lg shadow-maligai p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 bg-gradient-to-br ${spot.color} rounded-full`}>
                      <MapPin size={20} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-800">{spot.area}</p>
                      <p className="text-xs text-gray-600">{spot.orders} orders</p>
                    </div>
                  </div>
                  <span className="text-lg text-maligai-maroon">{spot.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${spot.percentage}%` }}
                    transition={{ delay: 0.5 + idx * 0.1, duration: 0.8 }}
                    className={`h-full bg-gradient-to-r ${spot.color} rounded-full`}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Insights */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-maligai-lg p-4">
            <p className="text-sm text-red-700 mb-1">🔥 Hotspot Alert</p>
            <p className="text-xs text-gray-600">Bus Stand area has 28% of all orders</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-maligai-lg p-4">
            <p className="text-sm text-green-700 mb-1">✅ Peak Hour</p>
            <p className="text-xs text-gray-600">6 PM - 8 PM receives most orders</p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 rounded-maligai-lg p-4">
            <p className="text-sm text-blue-700 mb-1">📈 Growing Area</p>
            <p className="text-xs text-gray-600">Gandhi Nagar orders up 15% this week</p>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
