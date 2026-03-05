import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Eye, MessageSquare, CheckCircle, X } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { Button } from '../../components/Button';

const mockDisputes = [
  {
    id: 'DIS001',
    orderId: 'ORD245',
    type: 'Missing Item',
    customer: 'Lakshmi',
    store: 'Nachiyar Supermarket',
    description: 'Coconut oil was missing from delivery',
    amount: 180,
    status: 'open',
    date: '2026-03-04',
    time: '7:30 PM'
  },
  {
    id: 'DIS002',
    orderId: 'ORD238',
    type: 'Wrong Item',
    customer: 'Murugan',
    store: 'Sri Murugan Stores',
    description: 'Received different brand of rice',
    amount: 65,
    status: 'investigating',
    date: '2026-03-04',
    time: '5:15 PM'
  },
  {
    id: 'DIS003',
    orderId: 'ORD232',
    type: 'Quality Issue',
    customer: 'Devi',
    store: 'Lakshmi Provisions',
    description: 'Vegetables not fresh',
    amount: 120,
    status: 'resolved',
    date: '2026-03-03',
    time: '8:20 PM'
  }
];

export function AdminDisputes() {
  const [disputes, setDisputes] = useState(mockDisputes);
  const [selectedDispute, setSelectedDispute] = useState<typeof mockDisputes[0] | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredDisputes = filterStatus === 'all' 
    ? disputes 
    : disputes.filter(d => d.status === filterStatus);

  const statusColors: Record<string, string> = {
    'open': 'bg-red-100 text-red-700',
    'investigating': 'bg-orange-100 text-orange-700',
    'resolved': 'bg-green-100 text-green-700'
  };

  const openCount = disputes.filter(d => d.status === 'open').length;
  const investigatingCount = disputes.filter(d => d.status === 'investigating').length;
  const resolvedCount = disputes.filter(d => d.status === 'resolved').length;

  return (
    <AdminLayout activeTab="disputes">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl text-maligai-maroon mb-1">Disputes & Issues</h1>
            <p className="text-sm text-gray-600 tamil-text">புகார்கள் மற்றும் சிக்கல்கள்</p>
          </div>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle size={24} className="text-red-600" />
              <span className="text-sm text-gray-600">Open</span>
            </div>
            <p className="text-3xl text-red-600">{openCount}</p>
          </div>

          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <div className="flex items-center gap-3 mb-2">
              <MessageSquare size={24} className="text-orange-600" />
              <span className="text-sm text-gray-600">Investigating</span>
            </div>
            <p className="text-3xl text-orange-600">{investigatingCount}</p>
          </div>

          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle size={24} className="text-maligai-green" />
              <span className="text-sm text-gray-600">Resolved</span>
            </div>
            <p className="text-3xl text-maligai-green">{resolvedCount}</p>
          </div>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-4">
          {['all', 'open', 'investigating', 'resolved'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-full text-sm ${
                filterStatus === status
                  ? 'bg-maligai-maroon text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Disputes List */}
        <div className="bg-white rounded-maligai-lg shadow-maligai overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-maligai-offwhite border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Dispute ID</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Order ID</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Type</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Customer</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Store</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Status</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Date</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDisputes.map((dispute, idx) => (
                  <motion.tr
                    key={dispute.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-gray-100 hover:bg-maligai-offwhite transition-colors"
                  >
                    <td className="px-4 py-4 text-sm text-maligai-maroon">{dispute.id}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">{dispute.orderId}</td>
                    <td className="px-4 py-4 text-sm text-gray-800">{dispute.type}</td>
                    <td className="px-4 py-4 text-sm text-gray-800">{dispute.customer}</td>
                    <td className="px-4 py-4 text-sm text-gray-800">{dispute.store}</td>
                    <td className="px-4 py-4 text-sm text-maligai-maroon">₹{dispute.amount}</td>
                    <td className="px-4 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${statusColors[dispute.status]}`}>
                        {dispute.status.charAt(0).toUpperCase() + dispute.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-600">{dispute.date}</td>
                    <td className="px-4 py-4">
                      <button
                        onClick={() => setSelectedDispute(dispute)}
                        className="text-maligai-maroon hover:underline"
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
