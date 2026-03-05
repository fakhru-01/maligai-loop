import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { QrCode, Navigation, Phone, CheckCircle, Camera } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';

export function RiderPickup() {
  const navigate = useNavigate();
  const { updateOrderStatus } = useApp();
  const [scanned, setScanned] = useState(false);

  const orderDetails = {
    id: 'ORD001',
    storeName: 'Nachiyar Supermarket',
    storeNameTamil: 'நாச்சியார் சூப்பர்மார்க்கெட்',
    storeAddress: 'Near Bus Stand, Ramanathapuram',
    storePhone: '+91 98765 43210',
    items: 3,
    earnings: 35
  };

  const handleScanQR = () => {
    setScanned(true);
    updateOrderStatus('ORD001', 'out-for-delivery');
    setTimeout(() => {
      navigate('/rider/delivery');
    }, 2000);
  };

  if (scanned) {
    return (
      <div className="min-h-screen bg-maligai-offwhite flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="p-6 bg-maligai-green rounded-full mb-4">
            <CheckCircle size={60} className="text-white" />
          </div>
        </motion.div>
        <h2 className="text-2xl text-maligai-maroon mb-2">Order Picked Up!</h2>
        <p className="tamil-text text-lg text-gray-600">எடுத்துச் சென்றீர்கள்!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Pickup Order" titleTamil="ஆர்டர் எடுக்க" showBack />

      <div className="flex-1 overflow-auto px-4 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {/* Order Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-gradient-to-br from-maligai-yellow to-maligai-yellow/80 rounded-maligai-lg shadow-maligai-md p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl text-maligai-maroon mb-1">#{orderDetails.id}</h2>
                <p className="text-sm text-maligai-maroon/70">{orderDetails.items} items</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-maligai-maroon/70">You'll earn</p>
                <p className="text-2xl text-maligai-maroon">₹{orderDetails.earnings}</p>
              </div>
            </div>
          </motion.div>

          {/* Store Details */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-4">
            <h3 className="text-maligai-maroon mb-3">Pickup From</h3>
            <div className="space-y-2">
              <div>
                <p className="text-sm text-gray-800">{orderDetails.storeName}</p>
                <p className="text-xs tamil-text text-gray-600">{orderDetails.storeNameTamil}</p>
              </div>
              <div className="flex items-start gap-2">
                <Navigation size={16} className="text-gray-400 mt-1" />
                <p className="text-sm text-gray-600">{orderDetails.storeAddress}</p>
              </div>
              <a 
                href={`tel:${orderDetails.storePhone}`}
                className="flex items-center gap-2 text-sm text-maligai-green hover:underline"
              >
                <Phone size={16} />
                {orderDetails.storePhone}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <Button
            onClick={() => {/* Mock navigation */}}
            variant="secondary"
            className="w-full"
            size="lg"
          >
            <Navigation size={20} />
            Navigate to Store
          </Button>

          {/* QR Scanner */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <h3 className="text-maligai-maroon mb-4 text-center">Scan Pickup Code</h3>
            <p className="text-sm text-gray-600 mb-4 text-center tamil-text">
              கடையில் உள்ள QR குறியீட்டை ஸ்கேன் செய்யவும்
            </p>
            
            <div className="bg-gray-100 rounded-maligai p-8 mb-4 flex items-center justify-center">
              <Camera size={80} className="text-gray-400" />
            </div>

            <Button
              onClick={handleScanQR}
              className="w-full"
              size="lg"
            >
              <QrCode size={20} />
              Scan QR Code
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
