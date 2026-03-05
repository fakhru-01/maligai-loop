import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Package, CheckCircle, Bike, Phone, MapPin, Clock } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';
import type { OrderStatus } from '../../data/orders';

const orderStages: { status: OrderStatus; label: string; labelTamil: string }[] = [
  { status: 'placed', label: 'Order Placed', labelTamil: 'ஆர்டர் செய்யப்பட்டது' },
  { status: 'packing', label: 'Packing', labelTamil: 'பேக்கிங்' },
  { status: 'ready', label: 'Ready', labelTamil: 'தயார்' },
  { status: 'rider-assigned', label: 'Rider Assigned', labelTamil: 'டெலிவரி பாய் ஒதுக்கப்பட்டது' },
  { status: 'out-for-delivery', label: 'Out for Delivery', labelTamil: 'வழியில்' },
  { status: 'delivered', label: 'Delivered', labelTamil: 'வந்தது' }
];

export function OrderTracking() {
  const navigate = useNavigate();
  const { currentOrder, updateOrderStatus } = useApp();
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    if (!currentOrder) {
      navigate('/customer/home');
      return;
    }

    // Auto-progress order status for demo
    const progressOrder = () => {
      if (!currentOrder) return;

      const currentIndex = orderStages.findIndex(s => s.status === currentOrder.status);
      if (currentIndex < orderStages.length - 1) {
        const nextStatus = orderStages[currentIndex + 1].status;
        setTimeout(() => {
          updateOrderStatus(currentOrder.id, nextStatus);
          
          // Show map when rider assigned
          if (nextStatus === 'rider-assigned' || nextStatus === 'out-for-delivery') {
            setShowMap(true);
          }
        }, 5000);
      }
    };

    progressOrder();
  }, [currentOrder?.status]);

  if (!currentOrder) return null;

  const currentStageIndex = orderStages.findIndex(s => s.status === currentOrder.status);

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Track Order" titleTamil="ஆர்டர் டிராக்" showBack />

      <div className="flex-1 overflow-auto">
        {/* Order Info */}
        <div className="bg-white px-4 py-4 shadow-maligai mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-maligai-maroon">Order #{currentOrder.id}</h3>
            <span className="px-3 py-1 bg-maligai-green text-white text-xs rounded-full">
              {orderStages[currentStageIndex].label}
            </span>
          </div>
          <p className="text-sm text-gray-600">{currentOrder.storeName}</p>
          <p className="text-xs tamil-text text-gray-500">{currentOrder.storeNameTamil}</p>
        </div>

        {/* Live Map (when rider assigned) */}
        {showMap && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="bg-white mb-4 overflow-hidden shadow-maligai"
          >
            <div className="relative h-64 bg-gradient-to-br from-blue-50 to-blue-100">
              {/* Mock map */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <Bike size={48} className="text-maligai-maroon mx-auto mb-2" />
                  </motion.div>
                  <p className="text-sm text-gray-600">Rider on the way</p>
                  <p className="text-xs tamil-text text-gray-500">வருகிறார்</p>
                </div>
              </div>
              
              {/* Mock route line */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ opacity: 0.3 }}>
                <motion.path
                  d="M 50 200 Q 150 100, 250 50"
                  stroke="#7B1E3A"
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray="10 5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </svg>
            </div>
          </motion.div>
        )}

        {/* Rider Info (when assigned) */}
        {(currentOrder.status === 'rider-assigned' || currentOrder.status === 'out-for-delivery') && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mx-4 mb-4 bg-white rounded-maligai shadow-maligai p-4"
          >
            <div className="flex items-center gap-4">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
                alt="Rider"
                className="w-16 h-16 rounded-full object-cover"
              />
              <div className="flex-1">
                <h4 className="text-maligai-maroon">Karthik</h4>
                <p className="text-sm tamil-text text-gray-600">கார்த்திக்</p>
                <div className="flex items-center gap-1 mt-1">
                  <CheckCircle size={14} className="text-maligai-green" />
                  <span className="text-xs text-gray-600">TN 79 AB 1234</span>
                </div>
              </div>
              <a 
                href="tel:+919876543220"
                className="p-3 bg-maligai-green text-white rounded-full hover:bg-[#1B5E20] transition-colors"
              >
                <Phone size={20} />
              </a>
            </div>
          </motion.div>
        )}

        {/* Order Progress */}
        <div className="px-4 py-6">
          <div className="bg-white rounded-maligai shadow-maligai p-6">
            <h3 className="text-maligai-maroon mb-6">Order Status</h3>
            <div className="space-y-6">
              {orderStages.map((stage, idx) => {
                const isCompleted = idx <= currentStageIndex;
                const isCurrent = idx === currentStageIndex;

                return (
                  <div key={stage.status} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isCompleted 
                            ? isCurrent
                              ? 'bg-maligai-maroon animate-pulse'
                              : 'bg-maligai-green'
                            : 'bg-gray-200'
                        }`}
                      >
                        {isCompleted && !isCurrent ? (
                          <CheckCircle size={20} className="text-white" />
                        ) : (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </motion.div>
                      {idx < orderStages.length - 1 && (
                        <div className={`w-0.5 h-12 ${isCompleted ? 'bg-maligai-green' : 'bg-gray-200'}`}></div>
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <p className={`text-sm mb-1 ${isCurrent ? 'text-maligai-maroon' : isCompleted ? 'text-gray-700' : 'text-gray-400'}`}>
                        {stage.label}
                      </p>
                      <p className={`text-xs tamil-text ${isCurrent ? 'text-gray-600' : 'text-gray-400'}`}>
                        {stage.labelTamil}
                      </p>
                      {isCurrent && (
                        <p className="text-xs text-maligai-green mt-1">In progress...</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Delivery Address */}
        <div className="px-4 pb-4">
          <div className="bg-white rounded-maligai shadow-maligai p-4">
            <h3 className="text-maligai-maroon mb-3 flex items-center gap-2">
              <MapPin size={18} />
              Delivery Address
            </h3>
            <p className="text-sm text-gray-700">{currentOrder.deliveryAddress.house}</p>
            <p className="text-sm text-gray-600">{currentOrder.deliveryAddress.landmark}</p>
            <p className="text-sm text-gray-600">{currentOrder.deliveryAddress.area}</p>
          </div>
        </div>

        {/* OTP Card (when out for delivery) */}
        {currentOrder.status === 'out-for-delivery' && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="px-4 pb-4"
          >
            <div className="bg-gradient-to-br from-maligai-yellow to-maligai-yellow/80 rounded-maligai-lg shadow-maligai-lg p-6 text-center">
              <p className="text-sm text-maligai-maroon mb-2">Delivery OTP</p>
              <p className="text-4xl tracking-widest text-maligai-maroon mb-2 font-mono">
                {currentOrder.otp}
              </p>
              <p className="text-xs text-maligai-maroon/70 tamil-text">
                பொருட்களை சரிபார்த்த பின் OTP கொடுக்கவும்
              </p>
              <p className="text-xs text-maligai-maroon/70 mt-1">
                Share after checking items
              </p>
            </div>
          </motion.div>
        )}

        {/* Order Complete */}
        {currentOrder.status === 'delivered' && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="px-4 pb-4"
          >
            <div className="bg-white rounded-maligai shadow-maligai p-6 text-center">
              <CheckCircle size={64} className="text-maligai-green mx-auto mb-4" />
              <h3 className="text-xl text-maligai-maroon mb-2">Order Delivered!</h3>
              <p className="text-sm tamil-text text-gray-600 mb-6">ஆர்டர் கிடைத்தது!</p>
              <Button onClick={() => navigate('/customer/rating')} className="w-full">
                Rate Your Experience
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
