import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutDashboard, Package, Bike, Store, MapPin, IndianRupee, FileText, AlertCircle, Menu, X } from 'lucide-react';

interface AdminLayoutProps {
  children: React.ReactNode;
  activeTab: string;
}

export function AdminLayout({ children, activeTab }: AdminLayoutProps) {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview', labelTamil: 'மேலோட்டம்', path: '/admin/dashboard' },
    { id: 'orders', icon: Package, label: 'Live Orders', labelTamil: 'நேரடி ஆர்டர்கள்', path: '/admin/orders' },
    { id: 'riders', icon: Bike, label: 'Rider Tracking', labelTamil: 'டெலிவரி வரைபடம்', path: '/admin/riders' },
    { id: 'stores', icon: Store, label: 'Store Management', labelTamil: 'கடை மேலாண்மை', path: '/admin/stores' },
    { id: 'heatmap', icon: MapPin, label: 'Order Heat Map', labelTamil: 'ஆர்டர் வரைபடம்', path: '/admin/heatmap' },
    { id: 'cod', icon: IndianRupee, label: 'COD Ledger', labelTamil: 'COD கணக்கு', path: '/admin/cod-ledger' },
    { id: 'reports', icon: FileText, label: 'Reports', labelTamil: 'அறிக்கைகள்', path: '/admin/reports' },
    { id: 'disputes', icon: AlertCircle, label: 'Disputes', labelTamil: 'புகார்கள்', path: '/admin/disputes' }
  ];

  return (
    <div className="flex h-screen bg-maligai-offwhite">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 0 }}
        className="bg-maligai-maroon text-white shadow-maligai-lg overflow-hidden"
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-maligai-yellow rounded-lg">
              <LayoutDashboard size={28} className="text-maligai-maroon" />
            </div>
            <div>
              <h1 className="text-xl">Maligai Loop</h1>
              <p className="text-xs opacity-75">Admin Panel</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-maligai transition-colors ${
                    isActive 
                      ? 'bg-white/20 backdrop-blur-sm' 
                      : 'hover:bg-white/10'
                  }`}
                >
                  <Icon size={20} />
                  <div className="text-left flex-1">
                    <p className="text-sm">{item.label}</p>
                    <p className="text-xs opacity-75 tamil-text">{item.labelTamil}</p>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </motion.aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-600">Admin</p>
              <p className="text-xs text-gray-500">admin@maligailoop.com</p>
            </div>
            <div className="w-10 h-10 bg-maligai-maroon text-white rounded-full flex items-center justify-center">
              A
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}