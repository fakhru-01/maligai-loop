import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Package, Filter, Download, Eye, MapPin, Phone, Clock } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { Button } from '../../components/Button';

const mockLiveOrders = [
  {
    id: 'ORD248',
    time: '2 mins ago',
    customer: 'Lakshmi',
    store: 'Nachiyar Supermarket',
    rider: 'Karthik',
    amount: 340,
    status: 'out-for-delivery',
    payment: 'cod',
    area: 'Ramanathapuram'
  },
  {
    id: 'ORD247',
    time: '5 mins ago',
    customer: 'Murugan',
    store: 'Sri Murugan Stores',
    rider: 'Pending',
    amount: 580,
    status: 'ready',
    payment: 'upi',
    area: 'Paramakudi'
  },
  {
    id: 'ORD246',
    time: '8 mins ago',
    customer: 'Devi',
    store: 'Lakshmi Provisions',
    rider: 'Murugan',
    amount: 420,
    status: 'packing',
    payment: 'card',
    area: 'Ramanathapuram'
  },
  {
    id: 'ORD245',
    time: '12 mins ago',
    customer: 'Kumar',
    store: 'Annai Provision',
    rider: 'Karthik',
    amount: 650,
    status: 'placed',
    payment: 'cod',
    area: 'Paramakudi'
  }
];

export function AdminOrders() {
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<typeof mockLiveOrders[0] | null>(null);

  const statusColors: Record<string, string> = {
    'placed': 'bg-orange-100 text-orange-700',
    'packing': 'bg-blue-100 text-blue-700',
    'ready': 'bg-purple-100 text-purple-700',
    'out-for-delivery': 'bg-green-100 text-green-700',
    'delivered': 'bg-gray-100 text-gray-700'
  };

  const statusLabels: Record<string, { en: string; ta: string }> = {
    'placed': { en: 'Placed', ta: 'வைக்கப்பட்டது' },
    'packing': { en: 'Packing', ta: 'பேக்கிங்' },
    'ready': { en: 'Ready', ta: 'தயார்' },
    'out-for-delivery': { en: 'Out for Delivery', ta: 'வழியில்' },
    'delivered': { en: 'Delivered', ta: 'வந்தது' }
  };

  return (
    <AdminLayout activeTab="orders">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl text-maligai-maroon mb-1">Live Orders</h1>
            <p className="text-sm text-gray-600 tamil-text">நேரடி ஆர்டர்கள்</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter size={18} />
              Filter
            </Button>
            <Button variant="secondary" size="sm">
              <Download size={18} />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['all', 'placed', 'packing', 'ready', 'out-for-delivery', 'delivered'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm ${
                filterStatus === status
                  ? 'bg-maligai-maroon text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {status === 'all' ? 'All' : statusLabels[status]?.en || status}
            </button>
          ))}
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-maligai-lg shadow-maligai overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-maligai-offwhite border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Order ID</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Time</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Customer</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Store</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Rider</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Area</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Payment</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {mockLiveOrders.map((order, idx) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-gray-100 hover:bg-maligai-offwhite transition-colors"
                  >
                    <td className="px-4 py-4 text-sm text-maligai-maroon">{order.id}</td>
                    <td className="px-4 py-4 text-sm text-gray-600 whitespace-nowrap">{order.time}</td>
                    <td className="px-4 py-4 text-sm text-gray-800">{order.customer}</td>
                    <td className="px-4 py-4 text-sm text-gray-800">{order.store}</td>
                    <td className="px-4 py-4 text-sm text-gray-800">{order.rider}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{order.area}</td>
                    <td className="px-4 py-4 text-sm text-maligai-maroon">₹{order.amount}</td>
                    <td className="px-4 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        order.payment === 'cod' 
                          ? 'bg-orange-100 text-orange-700' 
                          : 'bg-green-100 text-green-700'
                      }`}>
                        {order.payment.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${statusColors[order.status]}`}>
                        {statusLabels[order.status]?.en}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="text-maligai-maroon hover:underline text-sm"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
