import React, { useState } from 'react';
import { motion } from 'motion/react';
import { IndianRupee, Download, Filter, AlertCircle, CheckCircle } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { Button } from '../../components/Button';

const mockCODTransactions = [
  {
    id: 'COD001',
    orderId: 'ORD248',
    rider: 'Karthik',
    amount: 340,
    collected: true,
    settled: false,
    date: '2026-03-04',
    time: '6:30 PM'
  },
  {
    id: 'COD002',
    orderId: 'ORD245',
    rider: 'Karthik',
    amount: 650,
    collected: true,
    settled: false,
    date: '2026-03-04',
    time: '5:45 PM'
  },
  {
    id: 'COD003',
    orderId: 'ORD242',
    rider: 'Murugan',
    amount: 520,
    collected: true,
    settled: true,
    date: '2026-03-04',
    time: '4:20 PM'
  },
  {
    id: 'COD004',
    orderId: 'ORD238',
    rider: 'Karthik',
    amount: 780,
    collected: true,
    settled: true,
    date: '2026-03-04',
    time: '2:10 PM'
  }
];

export function CODLedger() {
  const [filterSettled, setFilterSettled] = useState('all');

  const totalCollected = mockCODTransactions
    .filter(t => t.collected)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalSettled = mockCODTransactions
    .filter(t => t.settled)
    .reduce((sum, t) => sum + t.amount, 0);
  
  const pending = totalCollected - totalSettled;

  const filteredTransactions = filterSettled === 'all' 
    ? mockCODTransactions 
    : mockCODTransactions.filter(t => t.settled === (filterSettled === 'settled'));

  return (
    <AdminLayout activeTab="cod">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl text-maligai-maroon mb-1">COD Ledger</h1>
            <p className="text-sm text-gray-600 tamil-text">COD கணக்கு புத்தகம்</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter size={18} />
              Filter
            </Button>
            <Button variant="secondary" size="sm">
              <Download size={18} />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-blue-50 rounded-maligai">
                <IndianRupee size={24} className="text-blue-600" />
              </div>
              <span className="text-sm text-gray-600">Total Collected</span>
            </div>
            <p className="text-3xl text-maligai-maroon">₹{totalCollected.toLocaleString('en-IN')}</p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-green-50 rounded-maligai">
                <CheckCircle size={24} className="text-maligai-green" />
              </div>
              <span className="text-sm text-gray-600">Settled</span>
            </div>
            <p className="text-3xl text-maligai-green">₹{totalSettled.toLocaleString('en-IN')}</p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-orange-50 rounded-maligai">
                <AlertCircle size={24} className="text-orange-600" />
              </div>
              <span className="text-sm text-gray-600">Pending</span>
            </div>
            <p className="text-3xl text-orange-600">₹{pending.toLocaleString('en-IN')}</p>
          </motion.div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-4">
          {['all', 'pending', 'settled'].map(filter => (
            <button
              key={filter}
              onClick={() => setFilterSettled(filter)}
              className={`px-4 py-2 rounded-full text-sm ${
                filterSettled === filter
                  ? 'bg-maligai-maroon text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        {/* Transactions Table */}
        <div className="bg-white rounded-maligai-lg shadow-maligai overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-maligai-offwhite border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Transaction ID</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Order ID</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Rider</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Amount</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Date & Time</th>
                  <th className="px-4 py-3 text-left text-sm text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.map((txn, idx) => (
                  <motion.tr
                    key={txn.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="border-b border-gray-100 hover:bg-maligai-offwhite transition-colors"
                  >
                    <td className="px-4 py-4 text-sm text-gray-600">{txn.id}</td>
                    <td className="px-4 py-4 text-sm text-maligai-maroon">{txn.orderId}</td>
                    <td className="px-4 py-4 text-sm text-gray-800">{txn.rider}</td>
                    <td className="px-4 py-4 text-sm text-maligai-maroon">₹{txn.amount}</td>
                    <td className="px-4 py-4 text-sm text-gray-600">
                      {txn.date} • {txn.time}
                    </td>
                    <td className="px-4 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        txn.settled
                          ? 'bg-green-100 text-green-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}>
                        {txn.settled ? 'Settled' : 'Pending'}
                      </span>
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
