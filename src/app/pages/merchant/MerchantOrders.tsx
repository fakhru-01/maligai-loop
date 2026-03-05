import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Package, MapPin, Phone, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';

// Mock orders for merchant
const mockMerchantOrders = [
  {
    id: 'ORD001',
    customerName: 'Lakshmi',
    customerPhone: '+91 98765 43210',
    items: [
      { name: 'Ponni Rice', nameTamil: 'பொன்னி அரிசி', quantity: 2, price: 65 },
      { name: 'Coconut Oil', nameTamil: 'தேங்காய் எண்ணெய்', quantity: 1, price: 180 },
      { name: 'Tomato', nameTamil: 'தக்காளி', quantity: 1, price: 30 }
    ],
    total: 340,
    paymentMethod: 'cod' as const,
    landmark: 'Opposite Amman Temple',
    area: 'Ramanathapuram',
    status: 'placed' as const,
    time: '2 mins ago'
  },
  {
    id: 'ORD002',
    customerName: 'Murugan',
    customerPhone: '+91 98765 43211',
    items: [
      { name: 'Toor Dal', nameTamil: 'துவரம் பருப்பு', quantity: 1, price: 140 },
      { name: 'Turmeric Powder', nameTamil: 'மஞ்சள் தூள்', quantity: 2, price: 80 }
    ],
    total: 300,
    paymentMethod: 'upi' as const,
    landmark: 'Near Government School',
    area: 'Paramakudi',
    status: 'packing' as const,
    time: '8 mins ago'
  }
];

export function MerchantOrders() {
  const navigate = useNavigate();
  const { updateOrderStatus } = useApp();
  const [orders, setOrders] = useState(mockMerchantOrders);
  const [selectedOrder, setSelectedOrder] = useState<typeof mockMerchantOrders[0] | null>(null);

  const handleAccept = (orderId: string) => {
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status: 'packing' as const } : o
    ));
    updateOrderStatus(orderId, 'packing');
  };

  const handleReject = (orderId: string) => {
    setOrders(prev => prev.filter(o => o.id !== orderId));
  };

  const handleReady = (orderId: string) => {
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status: 'ready' as const } : o
    ));
    updateOrderStatus(orderId, 'ready');
    navigate('/merchant/pickup-qr', { state: { orderId } });
  };

  if (selectedOrder) {
    return (
      <div className="min-h-screen bg-maligai-offwhite flex flex-col">
        <Header 
          title={`Order #${selectedOrder.id}`} 
          showBack
          rightAction={
            <button onClick={() => setSelectedOrder(null)} className="text-white">
              Close
            </button>
          }
        />

        <div className="flex-1 overflow-auto px-4 py-4">
          {/* Customer Info */}
          <div className="bg-white rounded-maligai shadow-maligai p-4 mb-4">
            <h3 className="text-maligai-maroon mb-3 flex items-center gap-2">
              <Phone size={18} />
              Customer Details
            </h3>
            <p className="text-sm text-gray-700 mb-1">{selectedOrder.customerName}</p>
            <p className="text-sm text-gray-600">{selectedOrder.customerPhone}</p>
            <div className="mt-3 pt-3 border-t border-gray-200">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-maligai-maroon mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-700">{selectedOrder.landmark}</p>
                  <p className="text-xs text-gray-600">{selectedOrder.area}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-maligai shadow-maligai p-4 mb-4">
            <h3 className="text-maligai-maroon mb-3">Order Items</h3>
            <div className="space-y-3">
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start pb-3 border-b border-gray-100 last:border-0">
                  <div className="flex-1">
                    <p className="text-sm text-gray-800">{item.name}</p>
                    <p className="text-xs tamil-text text-gray-600">{item.nameTamil}</p>
                    <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm text-maligai-maroon">₹{item.price * item.quantity}</p>
                </div>
              ))}
              <div className="flex justify-between pt-2">
                <span className="text-maligai-maroon">Total</span>
                <span className="text-lg text-maligai-maroon">₹{selectedOrder.total}</span>
              </div>
            </div>
          </div>

          {/* Payment Type */}
          <div className="bg-white rounded-maligai shadow-maligai p-4 mb-4">
            <h3 className="text-maligai-maroon mb-2">Payment Method</h3>
            <div className={`inline-block px-4 py-2 rounded-full text-sm ${
              selectedOrder.paymentMethod === 'cod' 
                ? 'bg-orange-100 text-orange-700' 
                : 'bg-green-100 text-green-700'
            }`}>
              {selectedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="border-t bg-white px-4 py-4 shadow-maligai-lg">
          {selectedOrder.status === 'placed' && (
            <div className="flex gap-3">
              <Button
                onClick={() => handleReject(selectedOrder.id)}
                variant="outline"
                className="flex-1"
              >
                <XCircle size={20} />
                Reject
              </Button>
              <Button
                onClick={() => handleAccept(selectedOrder.id)}
                className="flex-1"
              >
                <CheckCircle size={20} />
                Accept
              </Button>
            </div>
          )}
          {selectedOrder.status === 'packing' && (
            <Button
              onClick={() => handleReady(selectedOrder.id)}
              className="w-full"
              size="lg"
            >
              Mark as Ready to Dispatch
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maligai-offwhite">
      <Header 
        title="Orders" 
        titleTamil="ஆர்டர்கள்"
        showBack
      />

      <div className="px-4 py-4">
        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4 overflow-x-auto">
          {['All', 'Pending', 'Packing', 'Ready'].map(tab => (
            <button
              key={tab}
              className={`px-4 py-2 rounded-full whitespace-nowrap ${
                tab === 'All' 
                  ? 'bg-maligai-maroon text-white' 
                  : 'bg-white text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-3">
          {orders.map((order, idx) => (
            <motion.button
              key={order.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedOrder(order)}
              className="w-full bg-white rounded-maligai-lg shadow-maligai p-4 hover:shadow-maligai-md transition-all text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-maligai-maroon">#{order.id}</h3>
                  <p className="text-xs text-gray-500">{order.time}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  order.status === 'placed' 
                    ? 'bg-orange-100 text-orange-700' 
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {order.status === 'placed' ? 'New' : 'Packing'}
                </span>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-700">{order.customerName}</span>
                  <span className="text-xs text-gray-500">• {order.items.length} items</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <MapPin size={14} />
                  <span>{order.landmark}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className={`px-3 py-1 rounded-full text-xs ${
                  order.paymentMethod === 'cod' 
                    ? 'bg-yellow-100 text-yellow-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {order.paymentMethod === 'cod' ? 'COD' : 'Paid Online'}
                </span>
                <span className="text-lg text-maligai-maroon">₹{order.total}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-12">
            <Package size={60} className="text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No pending orders</p>
            <p className="text-sm tamil-text text-gray-500">ஆர்டர்கள் இல்லை</p>
          </div>
        )}
      </div>
    </div>
  );
}
