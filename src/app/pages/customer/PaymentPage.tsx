import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CreditCard, Smartphone, Wallet, CheckCircle2, AlertCircle } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';
import type { PaymentMethod } from '../../data/orders';

export function PaymentPage() {
  const navigate = useNavigate();
  const { cart, currentAddress, clearCart, setCurrentOrder } = useApp();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('cod');
  const [processing, setProcessing] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const deliveryFee = subtotal >= 200 ? 0 : 20;
  const total = subtotal + deliveryFee;

  const paymentMethods = [
    { 
      id: 'upi' as PaymentMethod, 
      name: 'UPI', 
      nameTamil: 'UPI பணம்',
      icon: Smartphone,
      description: 'GooglePay, PhonePe, Paytm'
    },
    { 
      id: 'card' as PaymentMethod, 
      name: 'Card', 
      nameTamil: 'அட்டை',
      icon: CreditCard,
      description: 'Debit / Credit Card'
    },
    { 
      id: 'cod' as PaymentMethod, 
      name: 'Cash on Delivery', 
      nameTamil: 'வீட்டில் பணம்',
      icon: Wallet,
      description: 'Check items before paying'
    }
  ];

  const handlePayment = () => {
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      // Create order
      const order = {
        id: `ORD${Date.now().toString().slice(-6)}`,
        storeId: cart[0]?.product.storeId || '1',
        storeName: 'Nachiyar Supermarket',
        storeNameTamil: 'நாச்சியார் சூப்பர்மார்க்கெட்',
        customerId: 'cust1',
        customerName: 'Lakshmi',
        customerPhone: currentAddress?.phone || '+91 98765 43210',
        deliveryAddress: {
          house: currentAddress?.house || '',
          landmark: currentAddress?.landmark || '',
          area: currentAddress?.area || ''
        },
        items: cart.map(item => ({
          product: item.product,
          quantity: item.quantity
        })),
        subtotal,
        deliveryFee,
        total,
        paymentMethod: selectedMethod,
        status: 'placed' as const,
        otp: Math.floor(1000 + Math.random() * 9000).toString(),
        createdAt: new Date(),
        updatedAt: new Date()
      };

      setCurrentOrder(order);
      clearCart();
      setProcessing(false);
      navigate('/customer/order-tracking');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Payment" titleTamil="பணம் செலுத்துதல்" showBack />

      <div className="flex-1 overflow-auto px-4 py-4">
        <div className="max-w-md mx-auto space-y-4">
          <div className="bg-white rounded-maligai shadow-maligai p-4">
            <h3 className="text-maligai-maroon mb-3">Select Payment Method</h3>
            <p className="text-sm tamil-text text-gray-600 mb-4">பணம் செலுத்தும் முறை</p>
            
            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                const isSelected = selectedMethod === method.id;
                
                return (
                  <motion.button
                    key={method.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full p-4 rounded-maligai border-2 transition-all ${
                      isSelected
                        ? 'border-maligai-maroon bg-maligai-yellow/10'
                        : 'border-gray-200 hover:border-maligai-maroon/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-full ${isSelected ? 'bg-maligai-maroon' : 'bg-gray-100'}`}>
                        <Icon size={20} className={isSelected ? 'text-white' : 'text-gray-600'} />
                      </div>
                      <div className="flex-1 text-left">
                        <p className="text-sm">{method.name}</p>
                        <p className="text-xs tamil-text text-gray-600">{method.nameTamil}</p>
                        <p className="text-xs text-gray-500 mt-1">{method.description}</p>
                      </div>
                      {isSelected && (
                        <CheckCircle2 size={24} className="text-maligai-maroon" />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* COD Message */}
          {selectedMethod === 'cod' && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-maligai-green/30 rounded-maligai p-4"
            >
              <div className="flex gap-3">
                <AlertCircle size={24} className="text-maligai-green flex-shrink-0" />
                <div>
                  <p className="text-sm text-maligai-green mb-1">
                    You can check items before paying
                  </p>
                  <p className="text-xs tamil-text text-gray-600">
                    பொருட்களை பார்த்த பிறகு பணம் கொடுக்கலாம்
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Order Summary */}
          <div className="bg-white rounded-maligai shadow-maligai p-4">
            <h3 className="text-maligai-maroon mb-3">Order Summary</h3>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Items ({cart.length})</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Fee</span>
                <span className={deliveryFee === 0 ? 'text-maligai-green' : ''}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-2 mt-2"></div>
              <div className="flex justify-between text-lg">
                <span className="text-maligai-maroon">Total</span>
                <span className="text-maligai-maroon">₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="border-t bg-white px-4 py-4 shadow-maligai-lg">
        <Button
          onClick={handlePayment}
          disabled={processing}
          className="w-full"
          size="lg"
        >
          {processing ? 'Processing...' : `Pay ₹${total}`}
        </Button>
        <p className="text-center text-xs text-gray-500 mt-2 tamil-text">
          பாதுகாப்பான பணம் செலுத்துதல்
        </p>
      </div>
    </div>
  );
}
