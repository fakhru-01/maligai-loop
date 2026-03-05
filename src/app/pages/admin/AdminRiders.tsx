import React from 'react';
import { useState } from 'react';
import { motion } from 'motion/react';
import { Bike, MapPin, Phone, Package, CheckCircle } from 'lucide-react';
import { AdminLayout } from './AdminLayout';

const mockRiders = [
  {
    id: 'R001',
    name: 'Karthik',
    nameTamil: 'கார்த்திக்',
    phone: '+91 98765 43220',
    vehicle: 'TN 79 AB 1234',
    status: 'delivering',
    currentLocation: 'Near Bus Stand',
    orderId: 'ORD248',
    rating: 4.9,
    todayOrders: 12,
    lat: 9.363,
    lng: 78.834
  },
  {
    id: 'R002',
    name: 'Murugan',
    nameTamil: 'முருகன்',
    phone: '+91 98765 43221',
    vehicle: 'TN 79 AB 5678',
    status: 'delivering',
    currentLocation: 'Main Road',
    orderId: 'ORD246',
    rating: 4.7,
    todayOrders: 10,
    lat: 9.371,
    lng: 78.842
  },
  {
    id: 'R003',
    name: 'Ravi',
    nameTamil: 'ரவி',
    phone: '+91 98765 43222',
    vehicle: 'TN 79 AB 9012',
    status: 'available',
    currentLocation: 'Near Temple',
    orderId: null,
    rating: 4.8,
    todayOrders: 8,
    lat: 9.358,
    lng: 78.828
  }
];

export function AdminRiders() {
  const [selectedRider, setSelectedRider] = useState<typeof mockRiders[0] | null>(null);

  return (
    <AdminLayout activeTab="riders">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl text-maligai-maroon mb-1">Rider Tracking</h1>
            <p className="text-sm text-gray-600 tamil-text">டெலிவரி கண்காணிப்பு</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Area */}
          <div className="lg:col-span-2 bg-white rounded-maligai-lg shadow-maligai overflow-hidden">
            <div className="relative h-[600px] bg-gradient-to-br from-blue-50 to-green-50">
              {/* Mock Map */}
              <div className="absolute inset-0 p-6">
                <div className="mb-4 flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-maligai inline-flex">
                  <MapPin size={18} className="text-maligai-maroon" />
                  <span className="text-sm text-gray-700">Ramanathapuram & Paramakudi</span>
                </div>

                {/* Rider Markers */}
                {mockRiders.map((rider, idx) => (
                  <motion.button
                    key={rider.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: idx * 0.2 }}
                    onClick={() => setSelectedRider(rider)}
                    className={`absolute p-3 rounded-full shadow-maligai-lg cursor-pointer hover:scale-110 transition-transform ${
                      rider.status === 'delivering' 
                        ? 'bg-maligai-green' 
                        : 'bg-gray-400'
                    }`}
                    style={{
                      top: `${20 + idx * 30}%`,
                      left: `${30 + idx * 20}%`
                    }}
                  >
                    <Bike size={24} className="text-white" />
                    {rider.status === 'delivering' && (
                      <motion.div
                        animate={{ scale: [1, 1.5, 1] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="absolute inset-0 bg-maligai-green rounded-full opacity-50"
                      ></motion.div>
                    )}
                  </motion.button>
                ))}

                {/* Store Markers */}
                <div className="absolute top-[40%] left-[25%] p-2 bg-maligai-maroon rounded-full shadow-maligai">
                  <Package size={20} className="text-white" />
                </div>
                <div className="absolute top-[60%] right-[30%] p-2 bg-maligai-maroon rounded-full shadow-maligai">
                  <Package size={20} className="text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Riders List */}
          <div className="space-y-4">
            <div className="bg-white rounded-maligai-lg shadow-maligai p-4">
              <h3 className="text-maligai-maroon mb-3">Active Riders ({mockRiders.length})</h3>
              <div className="space-y-3">
                {mockRiders.map((rider, idx) => (
                  <motion.button
                    key={rider.id}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setSelectedRider(rider)}
                    className={`w-full text-left p-3 rounded-maligai border-2 transition-all ${
                      selectedRider?.id === rider.id
                        ? 'border-maligai-maroon bg-maligai-yellow/10'
                        : 'border-gray-200 hover:border-maligai-maroon/30'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-3 h-3 rounded-full ${
                        rider.status === 'delivering' ? 'bg-maligai-green animate-pulse' : 'bg-gray-400'
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-800">{rider.name}</p>
                        <p className="text-xs tamil-text text-gray-600">{rider.nameTamil}</p>
                      </div>
                      <span className="text-xs text-gray-500">{rider.vehicle}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-600">
                      <span>{rider.currentLocation}</span>
                      <span>{rider.todayOrders} orders</span>
                    </div>
                    {rider.orderId && (
                      <div className="mt-2 px-2 py-1 bg-maligai-green/10 text-maligai-green text-xs rounded inline-block">
                        Delivering {rider.orderId}
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Selected Rider Details */}
            {selectedRider && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white rounded-maligai-lg shadow-maligai p-4"
              >
                <h3 className="text-maligai-maroon mb-3">Rider Details</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Name</p>
                    <p className="text-gray-800">{selectedRider.name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Phone</p>
                    <p className="text-gray-800">{selectedRider.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Vehicle</p>
                    <p className="text-gray-800">{selectedRider.vehicle}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Rating</p>
                    <p className="text-gray-800">⭐ {selectedRider.rating}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Today's Orders</p>
                    <p className="text-gray-800">{selectedRider.todayOrders} completed</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
