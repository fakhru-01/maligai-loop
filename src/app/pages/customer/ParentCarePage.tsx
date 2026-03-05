import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Heart, Camera, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { AddressCard } from '../../components/AddressCard';
import { useApp } from '../../context/AppContext';

export function ParentCarePage() {
  const navigate = useNavigate();
  const { userAddresses, cart } = useApp();
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [step, setStep] = useState<'select-address' | 'confirm' | 'delivered'>('select-address');
  const [proofPhoto, setProofPhoto] = useState<string>('');

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const selectedAddress = userAddresses.find(a => a.id === selectedAddressId);

  const handleContinue = () => {
    if (selectedAddressId) {
      setStep('confirm');
    }
  };

  const handlePlaceOrder = () => {
    // Simulate order placement
    setTimeout(() => {
      // Simulate delivery
      setTimeout(() => {
        setProofPhoto('https://images.unsplash.com/photo-1588964895597-cfccd6e2dbf9?w=400');
        setStep('delivered');
      }, 3000);
    }, 1000);
  };

  if (step === 'delivered') {
    return (
      <div className="min-h-screen bg-maligai-offwhite flex flex-col">
        <Header title="Parent Care" titleTamil="குடும்ப அக்கறை" />
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="mb-6"
          >
            <div className="p-6 bg-maligai-green rounded-full">
              <Heart size={60} className="text-white" />
            </div>
          </motion.div>
          
          <h2 className="text-2xl text-maligai-maroon mb-2 text-center">Delivered to Family!</h2>
          <p className="tamil-text text-lg text-gray-600 mb-8 text-center">குடும்பத்திற்கு சேர்ந்தது!</p>
          
          <div className="bg-white rounded-maligai-lg shadow-maligai p-4 mb-6 w-full max-w-sm">
            <p className="text-sm text-gray-600 mb-3 text-center tamil-text">டெலிவரி புகைப்படம்</p>
            <img 
              src={proofPhoto}
              alt="Delivery proof"
              className="w-full h-48 object-cover rounded-maligai mb-3"
            />
            <div className="flex items-center justify-center gap-2 text-maligai-green">
              <CheckCircle2 size={18} />
              <span className="text-sm">Proof of Care Sent</span>
            </div>
          </div>

          <Button onClick={() => navigate('/customer/home')} className="w-full max-w-sm">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  if (step === 'confirm') {
    return (
      <div className="min-h-screen bg-maligai-offwhite flex flex-col">
        <Header title="Confirm Order" titleTamil="உறுதிப்படுத்து" showBack />
        
        <div className="flex-1 overflow-auto px-4 py-6">
          <div className="max-w-md mx-auto space-y-4">
            <div className="bg-gradient-to-r from-pink-50 to-red-50 border-2 border-pink-200 rounded-maligai-lg p-4">
              <div className="flex items-center gap-3 mb-3">
                <Heart size={24} className="text-pink-600" />
                <h3 className="text-maligai-maroon">Sending with Love</h3>
              </div>
              <p className="text-sm text-gray-600 tamil-text">
                அன்புடன் அனுப்புகிறோம்
              </p>
            </div>

            <div className="bg-white rounded-maligai shadow-maligai p-4">
              <h3 className="text-maligai-maroon mb-3">Delivery To</h3>
              <p className="text-sm text-gray-700">{selectedAddress?.label}</p>
              <p className="text-sm text-gray-600">{selectedAddress?.house}</p>
              <p className="text-sm text-gray-600">{selectedAddress?.landmark}</p>
              <p className="text-sm text-gray-600">{selectedAddress?.area}</p>
            </div>

            <div className="bg-white rounded-maligai shadow-maligai p-4">
              <h3 className="text-maligai-maroon mb-3">Order Items</h3>
              <div className="space-y-2">
                {cart.map(item => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-gray-700">{item.product.name} x {item.quantity}</span>
                    <span className="text-maligai-maroon">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
                <div className="border-t pt-2 mt-2 flex justify-between">
                  <span className="text-maligai-maroon">Total</span>
                  <span className="text-maligai-maroon">₹{cartTotal}</span>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border-2 border-blue-200 rounded-maligai p-4">
              <p className="text-sm text-blue-900 mb-1">
                📸 Delivery photo will be sent to you after completion
              </p>
              <p className="text-xs tamil-text text-blue-700">
                டெலிவரி புகைப்படம் உங்களுக்கு அனுப்பப்படும்
              </p>
            </div>

            <Button onClick={handlePlaceOrder} className="w-full" size="lg">
              Place Order with Love
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Parent Care Mode" titleTamil="குடும்ப அக்கறை" showBack />

      <div className="flex-1 overflow-auto px-4 py-6">
        <div className="max-w-md mx-auto">
          <div className="bg-gradient-to-r from-pink-50 to-red-50 border-2 border-pink-200 rounded-maligai-lg p-6 mb-6">
            <div className="flex items-center gap-3 mb-3">
              <Heart size={32} className="text-pink-600" />
              <div>
                <h2 className="text-xl text-maligai-maroon">Send Groceries to Family</h2>
                <p className="text-sm tamil-text text-gray-600">குடும்பத்திற்கு மளிகை அனுப்பு</p>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              We'll deliver to your loved ones and send you a photo proof
            </p>
          </div>

          <h3 className="text-maligai-maroon mb-3">Select Delivery Address</h3>
          <p className="text-sm tamil-text text-gray-600 mb-4">முகவரியைத் தேர்ந்தெடுக்கவும்</p>

          <div className="space-y-3">
            {userAddresses.map(address => (
              <AddressCard
                key={address.id}
                address={address}
                selected={selectedAddressId === address.id}
                onClick={() => setSelectedAddressId(address.id)}
              />
            ))}
          </div>

          <Button
            onClick={handleContinue}
            disabled={!selectedAddressId}
            className="w-full mt-6"
            size="lg"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}
