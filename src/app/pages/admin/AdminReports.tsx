import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Download, Filter, Calendar, TrendingUp, Package, IndianRupee, Users } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { Button } from '../../components/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const monthlyData = [
  { month: 'Oct', orders: 4200, revenue: 1260000 },
  { month: 'Nov', orders: 4800, revenue: 1440000 },
  { month: 'Dec', orders: 5500, revenue: 1650000 },
  { month: 'Jan', orders: 5200, revenue: 1560000 },
  { month: 'Feb', orders: 6100, revenue: 1830000 },
  { month: 'Mar', orders: 2400, revenue: 720000 }
];

const categoryData = [
  { category: 'Rice & Grains', orders: 1250, revenue: 325000 },
  { category: 'Oil & Ghee', orders: 980, revenue: 294000 },
  { category: 'Vegetables', orders: 1560, revenue: 187200 },
  { category: 'Dairy', orders: 890, revenue: 133500 },
  { category: 'Spices', orders: 720, revenue: 144000 }
];

export function AdminReports() {
  const [reportType, setReportType] = useState('overview');

  return (
    <AdminLayout activeTab="reports">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl text-maligai-maroon mb-1">Reports & Analytics</h1>
            <p className="text-sm text-gray-600 tamil-text">அறிக்கைகள் மற்றும் பகுப்பாய்வு</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Calendar size={18} />
              Date Range
            </Button>
            <Button variant="secondary" size="sm">
              <Download size={18} />
              Export All
            </Button>
          </div>
        </div>

        {/* Report Type Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['overview', 'sales', 'performance', 'financial'].map(type => (
            <button
              key={type}
              onClick={() => setReportType(type)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm ${
                reportType === type
                  ? 'bg-maligai-maroon text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Package size={24} className="text-blue-600" />
              <span className="text-sm text-gray-600">Total Orders</span>
            </div>
            <p className="text-3xl text-maligai-maroon">24,200</p>
            <p className="text-xs text-green-600 mt-1">+15% from last month</p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <IndianRupee size={24} className="text-maligai-green" />
              <span className="text-sm text-gray-600">Total Revenue</span>
            </div>
            <p className="text-3xl text-maligai-green">₹72.6L</p>
            <p className="text-xs text-green-600 mt-1">+18% from last month</p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Users size={24} className="text-purple-600" />
              <span className="text-sm text-gray-600">Active Users</span>
            </div>
            <p className="text-3xl text-maligai-maroon">3,450</p>
            <p className="text-xs text-green-600 mt-1">+245 this week</p>
          </motion.div>

          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp size={24} className="text-orange-600" />
              <span className="text-sm text-gray-600">Avg Order Value</span>
            </div>
            <p className="text-3xl text-maligai-maroon">₹300</p>
            <p className="text-xs text-green-600 mt-1">+5% from last month</p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Trend */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <h3 className="text-maligai-maroon mb-4">6-Month Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="orders" fill="#7B1E3A" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category Performance */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <h3 className="text-maligai-maroon mb-4">Category Performance</h3>
            <div className="space-y-4">
              {categoryData.map((cat, idx) => (
                <motion.div
                  key={cat.category}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{cat.category}</span>
                    <span className="text-sm text-maligai-maroon">₹{(cat.revenue / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(cat.orders / 1560) * 100}%` }}
                      transition={{ delay: 0.5 + idx * 0.1, duration: 0.8 }}
                      className="h-full bg-maligai-maroon rounded-full"
                    ></motion.div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{cat.orders} orders</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
