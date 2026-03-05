import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Trash2, Plus, Minus, ShoppingBag, Shield } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';
import { CustomerBottomNav } from '../../components/CustomerBottomNav';

export function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateCartQuantity } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const deliveryFee = subtotal >= 200 ? 0 : 20;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-maligai-offwhite flex flex-col">
        <Header title="Cart" titleTamil="கூடை" showBack />
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <ShoppingBag size={80} className="text-gray-300 mb-4" />
          <h2 className="text-xl text-gray-600 mb-2">Your cart is empty</h2>
          <p className="text-sm text-gray-500 tamil-text mb-6">உங்கள் கூடை காலியாக உள்ளது</p>
          <Button onClick={() => navigate('/customer/home')}>
            Start Shopping
          </Button>
        </div>
        <CustomerBottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col pb-32">
      <Header title="Cart" titleTamil="கூடை" showBack />

      <div className="flex-1 overflow-auto px-4 py-4">
        {/* Cart Items */}
        <div className="space-y-3 mb-4">
          {cart.map((item, idx) => (
            <motion.div
              key={item.product.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white rounded-maligai shadow-maligai p-4"
            >
              <div className="flex gap-3">
                <img 
                  src={item.product.image} 
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-maligai-sm"
                />
                <div className="flex-1">
                  <h3 className="text-sm text-gray-800 mb-1">{item.product.name}</h3>
                  <p className="text-xs tamil-text text-gray-600 mb-2">{item.product.nameTamil}</p>
                  <p className="text-sm text-gray-500 mb-2">{item.product.unit}</p>
                  <p className="text-lg text-maligai-maroon">₹{item.product.price * item.quantity}</p>
                </div>
                <div className="flex flex-col justify-between items-end">
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="p-1 text-red-500 hover:bg-red-50 rounded transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                  <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-1">
                    <button
                      onClick={() => updateCartQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Check Before Pay Badge */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-maligai-green/30 rounded-maligai p-4 mb-4">
          <div className="flex items-center gap-3">
            <Shield size={24} className="text-maligai-green" />
            <div>
              <p className="text-sm text-maligai-green">Check Before Pay Enabled</p>
              <p className="text-xs tamil-text text-gray-600">பணம் கொடுப்பதற்கு முன் சரிபார்க்கவும்</p>
            </div>
          </div>
        </div>

        {/* Bill Details */}
        <div className="bg-white rounded-maligai shadow-maligai p-4">
          <h3 className="text-maligai-maroon mb-3">Bill Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery Fee</span>
              <span className={deliveryFee === 0 ? 'text-maligai-green' : ''}>
                {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
              </span>
            </div>
            {deliveryFee === 0 && (
              <p className="text-xs text-maligai-green">🎉 Free delivery on orders ≥ ₹200</p>
            )}
            <div className="border-t border-gray-200 pt-2 mt-2"></div>
            <div className="flex justify-between text-lg">
              <span className="text-maligai-maroon">Total</span>
              <span className="text-maligai-maroon">₹{total}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action */}
      <div className="border-t bg-white px-4 py-4 shadow-maligai-lg">
        <Button
          onClick={() => navigate('/customer/payment')}
          className="w-full"
          size="lg"
        >
          <span>Proceed to Payment</span>
          <span className="text-lg">₹{total}</span>
        </Button>
      </div>
      
      <CustomerBottomNav />
    </div>
  );
}