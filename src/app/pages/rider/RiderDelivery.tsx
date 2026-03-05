import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Navigation, Phone, MapPin, CheckCircle } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';

export function RiderDelivery() {
  const navigate = useNavigate();
  const { updateOrderStatus } = useApp();
  const [otpInput, setOtpInput] = useState('');
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [delivered, setDelivered] = useState(false);

  const deliveryDetails = {
    id: 'ORD001',
    customerName: 'Lakshmi',
    customerPhone: '+91 98765 43210',
    address: '12/3A, Gandhi Street',
    landmark: 'Opposite Amman Temple',
    area: 'Ramanathapuram',
    items: 3,
    total: 340,
    paymentMethod: 'cod' as const,
    correctOtp: '4567'
  };

  const handleCompleteDelivery = () => {
    if (otpInput === deliveryDetails.correctOtp) {
      setDelivered(true);
      updateOrderStatus('ORD001', 'delivered');
      setTimeout(() => {
        navigate('/rider/home');
      }, 2000);
    }
  };

  if (delivered) {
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
        <h2 className="text-2xl text-maligai-maroon mb-2">Delivered!</h2>
        <p className="tamil-text text-lg text-gray-600 mb-4">வழங்கப்பட்டது!</p>
        <div className="bg-white rounded-maligai shadow-maligai p-4">
          <p className="text-sm text-gray-600 text-center">You earned</p>
          <p className="text-3xl text-maligai-green text-center">₹35</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Delivery" titleTamil="டெலிவரி" showBack />

      <div className="flex-1 overflow-auto">
        {/* Map Area */}
        <div className="relative h-64 bg-gradient-to-br from-blue-50 to-blue-100">
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-center"
            >
              <div className="p-4 bg-white rounded-full shadow-maligai-lg mb-2">
                <Navigation size={40} className="text-maligai-maroon" />
              </div>
              <p className="text-sm text-gray-600">0.8 km away</p>
            </motion.div>
          </div>
        </div>

        <div className="px-4 py-4 space-y-4">
          {/* Customer Info */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-4">
            <h3 className="text-maligai-maroon mb-3">Customer Details</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-800">{deliveryDetails.customerName}</p>
              <a 
                href={`tel:${deliveryDetails.customerPhone}`}
                className="flex items-center gap-2 text-sm text-maligai-green hover:underline"
              >
                <Phone size={16} />
                {deliveryDetails.customerPhone}
              </a>
              <div className="pt-2 border-t border-gray-200">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-maligai-maroon mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-700">{deliveryDetails.address}</p>
                    <p className="text-sm text-gray-600">{deliveryDetails.landmark}</p>
                    <p className="text-sm text-gray-600">{deliveryDetails.area}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-4">
            <h3 className="text-maligai-maroon mb-3">Payment</h3>
            <div className="flex items-center justify-between">
              <span className={`px-4 py-2 rounded-full text-sm ${
                deliveryDetails.paymentMethod === 'cod'
                  ? 'bg-orange-100 text-orange-700'
                  : 'bg-green-100 text-green-700'
              }`}>
                {deliveryDetails.paymentMethod === 'cod' ? 'Collect Cash' : 'Paid Online'}
              </span>
              <span className="text-2xl text-maligai-maroon">₹{deliveryDetails.total}</span>
            </div>
            {deliveryDetails.paymentMethod === 'cod' && (
              <p className="text-xs text-orange-600 mt-2 tamil-text">
                வீட்டில் பணம் வசூலிக்கவும்
              </p>
            )}
          </div>

          {/* Actions */}
          {!showOtpInput ? (
            <div className="space-y-3">
              <Button
                onClick={() => {/* Mock navigation */}}
                variant="secondary"
                className="w-full"
                size="lg"
              >
                <Navigation size={20} />
                Navigate to Customer
              </Button>

              <Button
                onClick={() => setShowOtpInput(true)}
                className="w-full"
                size="lg"
              >
                I've Reached - Enter OTP
              </Button>
            </div>
          ) : (
            <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
              <h3 className="text-maligai-maroon mb-4 text-center">Enter Delivery OTP</h3>
              <p className="text-sm text-gray-600 mb-4 text-center tamil-text">
                வாடிக்கையாளரிடம் OTP பெறவும்
              </p>

              <div className="flex gap-3 justify-center mb-6">
                {[0, 1, 2, 3].map((i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    value={otpInput[i] || ''}
                    onChange={(e) => {
                      const newOtp = otpInput.split('');
                      newOtp[i] = e.target.value;
                      setOtpInput(newOtp.join(''));
                      if (e.target.value && i < 3) {
                        const nextInput = e.target.nextElementSibling as HTMLInputElement;
                        nextInput?.focus();
                      }
                    }}
                    className="w-14 h-14 text-center text-2xl bg-gray-50 border-2 border-gray-300 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
                  />
                ))}
              </div>

              <Button
                onClick={handleCompleteDelivery}
                disabled={otpInput.length !== 4}
                className="w-full"
                size="lg"
              >
                Complete Delivery
              </Button>

              <p className="text-xs text-center text-gray-500 mt-3">
                Hint: 4567 (for demo)
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
