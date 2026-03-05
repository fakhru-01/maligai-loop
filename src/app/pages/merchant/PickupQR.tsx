import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { QrCode, CheckCircle } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';

export function PickupQR() {
  const navigate = useNavigate();
  const location = useLocation();
  const { updateOrderStatus } = useApp();
  const [scanned, setScanned] = useState(false);
  const orderId = location.state?.orderId || 'ORD001';

  const handleRiderScanned = () => {
    setScanned(true);
    updateOrderStatus(orderId, 'rider-assigned');
    setTimeout(() => {
      navigate('/merchant/orders');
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
        <h2 className="text-2xl text-maligai-maroon mb-2">Picked Up!</h2>
        <p className="tamil-text text-lg text-gray-600">எடுத்துச் சென்றார்!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Pickup Code" titleTamil="எடுப்பு குறியீடு" showBack />

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-maligai-lg shadow-maligai-lg p-8 text-center max-w-sm"
        >
          <div className="mb-6">
            <h2 className="text-xl text-maligai-maroon mb-2">Order #{orderId}</h2>
            <p className="text-sm tamil-text text-gray-600">ஆர்டர் தயார்</p>
          </div>

          {/* Mock QR Code */}
          <div className="bg-white p-6 rounded-maligai border-4 border-maligai-maroon mb-6 inline-block">
            <div className="w-48 h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded flex items-center justify-center">
              <QrCode size={120} className="text-maligai-maroon" />
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-2">Ask rider to scan this code</p>
          <p className="text-xs tamil-text text-gray-500">
            டெலிவரி பையிடம் காட்டவும்
          </p>

          {/* Demo button */}
          <Button 
            onClick={handleRiderScanned}
            variant="secondary"
            className="w-full mt-6"
          >
            Simulate Rider Scan
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
