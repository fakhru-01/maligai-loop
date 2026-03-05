import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, IndianRupee, Package, Calendar, Download } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const weeklyData = [
  { day: 'Mon', orders: 32, revenue: 9600 },
  { day: 'Tue', orders: 28, revenue: 8400 },
  { day: 'Wed', orders: 35, revenue: 10500 },
  { day: 'Thu', orders: 30, revenue: 9000 },
  { day: 'Fri', orders: 38, revenue: 11400 },
  { day: 'Sat', orders: 45, revenue: 13500 },
  { day: 'Sun', orders: 40, revenue: 12000 }
];

const topProducts = [
  { name: 'Ponni Rice', sales: 145, revenue: 9425 },
  { name: 'Coconut Oil', sales: 89, revenue: 16020 },
  { name: 'Tomato', sales: 112, revenue: 3360 },
  { name: 'Toor Dal', sales: 67, revenue: 9380 },
  { name: 'Milk', sales: 134, revenue: 3752 }
];

export function MerchantEarnings() {
  const totalRevenue = weeklyData.reduce((sum, d) => sum + d.revenue, 0);
  const totalOrders = weeklyData.reduce((sum, d) => sum + d.orders, 0);
  const avgOrderValue = Math.round(totalRevenue / totalOrders);

  return (
    <div className="min-h-screen bg-maligai-offwhite">
      <Header title="Earnings Report" titleTamil="வருமான அறிக்கை" showBack />

      <div className="px-4 py-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-maligai shadow-maligai p-4"
          >
            <IndianRupee size={20} className="text-maligai-green mb-2" />
            <p className="text-xl text-maligai-maroon">₹{(totalRevenue / 1000).toFixed(1)}K</p>
            <p className="text-xs text-gray-600">This Week</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-maligai shadow-maligai p-4"
          >
            <Package size={20} className="text-blue-600 mb-2" />
            <p className="text-xl text-maligai-maroon">{totalOrders}</p>
            <p className="text-xs text-gray-600">Orders</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-maligai shadow-maligai p-4"
          >
            <TrendingUp size={20} className="text-orange-600 mb-2" />
            <p className="text-xl text-maligai-maroon">₹{avgOrderValue}</p>
            <p className="text-xs text-gray-600">Avg Order</p>
          </motion.div>
        </div>

        {/* Revenue Chart */}
        <div className="bg-white rounded-maligai-lg shadow-maligai p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-maligai-maroon">Weekly Revenue</h3>
            <Button variant="outline" size="sm">
              <Download size={16} />
              Export
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#7B1E3A" 
                strokeWidth={3}
                dot={{ fill: '#7B1E3A', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Products */}
        <div className="bg-white rounded-maligai-lg shadow-maligai p-6">
          <h3 className="text-maligai-maroon mb-4">Top Selling Products</h3>
          <div className="space-y-3">
            {topProducts.map((product, idx) => (
              <motion.div
                key={product.name}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-center justify-between p-3 bg-maligai-offwhite rounded-maligai"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-maligai-maroon text-white rounded-full flex items-center justify-center text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="text-sm text-gray-800">{product.name}</p>
                    <p className="text-xs text-gray-600">{product.sales} sold</p>
                  </div>
                </div>
                <p className="text-maligai-green">₹{product.revenue}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
