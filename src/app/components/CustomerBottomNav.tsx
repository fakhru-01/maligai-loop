import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, Clock, User } from 'lucide-react';

export function CustomerBottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: 'home', icon: Home, label: 'Home', labelTamil: 'முகப்பு', path: '/customer/home' },
    { id: 'cart', icon: ShoppingBag, label: 'Cart', labelTamil: 'கூடை', path: '/customer/cart' },
    { id: 'orders', icon: Clock, label: 'Orders', labelTamil: 'ஆர்டர்கள்', path: '/customer/order-history' },
    { id: 'profile', icon: User, label: 'Profile', labelTamil: 'சுயவிவரம்', path: '/customer/profile' }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-maligai-lg z-50">
      <div className="flex items-center justify-around px-2 py-3">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const active = isActive(tab.path);
          
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-maligai transition-all ${
                active ? 'text-maligai-maroon' : 'text-gray-500'
              }`}
            >
              <Icon size={24} strokeWidth={active ? 2.5 : 2} />
              <span className="text-xs">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
