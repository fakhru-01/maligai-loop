import React from 'react';
import { useNavigate } from "react-router-dom";
import { motion } from 'motion/react';
import { Play, Smartphone, Store, Bike, LayoutDashboard, ArrowRight, Info } from 'lucide-react';
import { Button } from '../components/Button';

export function DemoGuide() {
  const navigate = useNavigate();

  const demoFlows = [
    {
      app: 'Customer',
      icon: Smartphone,
      color: 'from-maligai-maroon to-[#5A1529]',
      steps: [
        'Watch splash animation & select Tamil language',
        'Login with OTP (any 10-digit number)',
        'Set up name and landmark-based address',
        'Browse stores and add items to cart',
        'Select Cash on Delivery payment',
        'Watch live order tracking with rider',
        'See OTP screen for delivery verification',
        'Rate rider and store'
      ],
      startPath: '/customer/splash'
    },
    {
      app: 'Merchant',
      icon: Store,
      color: 'from-maligai-green to-[#1B5E20]',
      steps: [
        'Login with Store ID and password',
        'View dashboard with today\'s stats',
        'Check new orders with customer details',
        'Accept orders and mark as packing',
        'Generate QR code for rider pickup',
        'Manage inventory with stock toggles',
        'View earnings and top products'
      ],
      startPath: '/merchant/login'
    },
    {
      app: 'Rider',
      icon: Bike,
      color: 'from-maligai-yellow to-orange-400',
      steps: [
        'Login with OTP',
        'Toggle online status',
        'Receive new order notification',
        'Accept order within 20 seconds',
        'Navigate to store and scan QR',
        'Navigate to customer with map',
        'Enter OTP to complete delivery',
        'Check wallet and earnings'
      ],
      startPath: '/rider/login'
    },
    {
      app: 'Admin',
      icon: LayoutDashboard,
      color: 'from-purple-600 to-blue-600',
      steps: [
        'Login to admin panel',
        'View real-time dashboard stats',
        'Track live orders across all stores',
        'Monitor rider locations on map',
        'Check order heat map by area',
        'Review COD ledger and settlements',
        'Manage stores and inventory',
        'Handle disputes and issues'
      ],
      startPath: '/admin/login'
    }
  ];

  return (
    <div className="min-h-screen bg-maligai-offwhite">
      <div className="bg-maligai-maroon text-white px-6 py-8">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="text-3xl mb-2">Maligai Loop Demo Guide</h1>
          <p className="tamil-text text-lg opacity-90">டெமோ வழிகாட்டி</p>
          <p className="text-sm opacity-75 mt-2">Explore all 4 connected systems</p>
        </motion.div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-maligai-lg p-4">
          <div className="flex gap-3">
            <Info size={24} className="text-blue-600 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-700 mb-1">
                This is a fully interactive prototype with 50+ screens. All systems are connected and simulate real-world interactions.
              </p>
              <p className="text-xs tamil-text text-gray-600">
                இது 50+ திரைகளுடன் கூடிய முழு ஊடாடும் மாதிரி
              </p>
            </div>
          </div>
        </div>

        {demoFlows.map((flow, idx) => {
          const Icon = flow.icon;
          return (
            <motion.div
              key={flow.app}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-maligai-lg shadow-maligai-md overflow-hidden"
            >
              <div className={`bg-gradient-to-r ${flow.color} text-white p-4 flex items-center gap-3`}>
                <Icon size={28} />
                <h2 className="text-xl">{flow.app} App</h2>
              </div>
              
              <div className="p-5">
                <h3 className="text-maligai-maroon mb-3 text-sm">Demo Flow:</h3>
                <ol className="space-y-2 mb-4">
                  {flow.steps.map((step, stepIdx) => (
                    <li key={stepIdx} className="flex gap-3 text-sm text-gray-700">
                      <span className="flex-shrink-0 w-6 h-6 bg-maligai-yellow text-maligai-maroon rounded-full flex items-center justify-center text-xs">
                        {stepIdx + 1}
                      </span>
                      <span className="flex-1">{step}</span>
                    </li>
                  ))}
                </ol>
                
                <Button
                  onClick={() => navigate(flow.startPath)}
                  className="w-full"
                  variant="primary"
                >
                  <Play size={20} />
                  Start {flow.app} Demo
                  <ArrowRight size={20} />
                </Button>
              </div>
            </motion.div>
          );
        })}

        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-maligai-green/30 rounded-maligai-lg p-4 text-center">
          <p className="text-sm text-maligai-green mb-2">💡 Pro Tip</p>
          <p className="text-xs text-gray-600">
            Open multiple browser tabs to see how actions in one app affect others in real-time!
          </p>
        </div>
      </div>
    </div>
  );
}
