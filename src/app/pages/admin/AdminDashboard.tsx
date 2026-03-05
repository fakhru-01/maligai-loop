import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Package, IndianRupee, Store, Bike, TrendingUp, TrendingDown, Users, ShoppingBag } from 'lucide-react';
import { AdminLayout } from './AdminLayout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const orderData = [
  { hour: '6 AM', orders: 8 },
  { hour: '8 AM', orders: 15 },
  { hour: '10 AM', orders: 28 },
  { hour: '12 PM', orders: 42 },
  { hour: '2 PM', orders: 35 },
  { hour: '4 PM', orders: 38 },
  { hour: '6 PM', orders: 52 },
  { hour: '8 PM', orders: 30 }
];

const storePerformance = [
  { name: 'Nachiyar', orders: 145, revenue: 42500 },
  { name: 'Sri Murugan', orders: 128, revenue: 38400 },
  { name: 'Lakshmi', orders: 112, revenue: 33600 },
  { name: 'Annai', orders: 98, revenue: 29400 }
];

const paymentMethodData = [
  { name: 'UPI', value: 45, color: '#2E7D32' },
  { name: 'Card', value: 20, color: '#F4B400' },
  { name: 'COD', value: 35, color: '#7B1E3A' }
];

export function AdminDashboard() {
  const navigate = useNavigate();
  const stats = [
    { 
      label: 'Total Orders Today', 
      labelTamil: 'இன்றைய ஆர்டர்கள்',
      value: '248', 
      change: '+12%', 
      icon: Package,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      label: 'Revenue Today', 
      labelTamil: 'இன்றைய வருமானம்',
      value: '₹74,320', 
      change: '+8%', 
      icon: IndianRupee,
      color: 'text-maligai-green',
      bgColor: 'bg-green-50'
    },
    { 
      label: 'Active Stores', 
      labelTamil: 'செயலில் கடைகள்',
      value: '32', 
      change: '+2', 
      icon: Store,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    { 
      label: 'Online Riders', 
      labelTamil: 'ஆன்லைன் டெலிவரி',
      value: '18', 
      change: '+3', 
      icon: Bike,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <AdminLayout activeTab="overview">
      <div className="p-6">
        <div className="mb-6">
          <div className="flex gap-4 mt-4">
  <button
    onClick={() => navigate('/admin/riders')}
    className="px-4 py-2 bg-maligai-maroon text-white rounded-maligai hover:opacity-90"
  >
    Manage Riders
  </button>

  <button
    onClick={() => navigate('/admin/stores')}
    className="px-4 py-2 bg-maligai-green text-white rounded-maligai hover:opacity-90"
  >
    Manage Stores
  </button>
</div>
          <h1 className="text-2xl text-maligai-maroon mb-1">Dashboard Overview</h1>
          <p className="text-sm text-gray-600 tamil-text">கண்காணிப்பு பலகை</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-maligai-lg shadow-maligai p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-3 ${stat.bgColor} rounded-maligai`}>
                    <Icon size={24} className={stat.color} />
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    stat.change.startsWith('+') 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl text-maligai-maroon mb-1">{stat.value}</p>
                <p className="text-xs text-gray-600">{stat.label}</p>
                <p className="text-xs tamil-text text-gray-500">{stat.labelTamil}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Orders Chart */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <h3 className="text-maligai-maroon mb-4">Orders by Hour</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={orderData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="hour" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="orders" fill="#7B1E3A" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
            <h3 className="text-maligai-maroon mb-4">Payment Methods</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={paymentMethodData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {paymentMethodData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-4">
              {paymentMethodData.map(method => (
                <div key={method.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: method.color }}></div>
                  <span className="text-xs text-gray-600">{method.name} ({method.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Store Performance */}
        <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-maligai-maroon">Top Performing Stores</h3>
            <button className="text-sm text-maligai-maroon hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {storePerformance.map((store, idx) => (
              <motion.div
                key={store.name}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center justify-between p-4 bg-maligai-offwhite rounded-maligai"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-maligai-maroon text-white rounded-full flex items-center justify-center">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-sm text-gray-800">{store.name}</p>
                    <p className="text-xs text-gray-600">{store.orders} orders</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-maligai-green">₹{store.revenue.toLocaleString('en-IN')}</p>
                  <p className="text-xs text-gray-500">Revenue</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
