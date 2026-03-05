import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Mic, Search, ChevronRight, Star, Clock, Navigation, Gift, Heart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { stores } from '../../data/stores';
import { CustomerBottomNav } from '../../components/CustomerBottomNav';

export function CustomerHome() {
  const navigate = useNavigate();
  const { currentAddress } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleVoiceSearch = () => {
    setIsListening(true);
    setTimeout(() => {
      setIsListening(false);
      setSearchQuery('அரிசி');
    }, 2000);
  };

  const banners = [
    {
      title: "Free Delivery Today",
      titleTamil: "இன்று இலவச விநியோகம்",
      subtitle: "On orders above ₹200",
      bgColor: "bg-gradient-to-r from-maligai-maroon to-[#5A1529]"
    },
    {
      title: "Fresh Vegetables Daily",
      titleTamil: "தினமும் புதிய காய்கறிகள்",
      subtitle: "Farm fresh at your door",
      bgColor: "bg-gradient-to-r from-maligai-green to-[#1B5E20]"
    }
  ];

  return (
    <div className="min-h-screen bg-maligai-offwhite pb-20">
      {/* Header with Address */}
      <div className="bg-maligai-maroon text-white px-4 py-4 shadow-maligai-md">
        <button 
          onClick={() => navigate('/customer/address-list')}
          className="flex items-center gap-2 hover:bg-white/10 p-2 -ml-2 rounded-maligai transition-colors"
        >
          <MapPin size={20} />
          <div className="flex-1 text-left">
            <p className="text-xs opacity-75">Delivering to</p>
            <p className="text-sm">{currentAddress?.label || 'Select Address'}</p>
          </div>
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Voice Search Button */}
      <div className="px-4 py-6 bg-white shadow-maligai">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleVoiceSearch}
          className={`w-full mb-4 p-6 rounded-maligai-lg shadow-maligai-md transition-all ${
            isListening 
              ? 'bg-gradient-to-r from-maligai-yellow to-maligai-yellow/80 animate-pulse' 
              : 'bg-gradient-to-r from-maligai-yellow to-maligai-yellow/90 hover:shadow-maligai-lg'
          }`}
        >
          <Mic size={40} className="text-maligai-maroon mx-auto mb-2" />
          <p className="text-maligai-maroon text-lg">
            {isListening ? 'Listening...' : 'Voice Search'}
          </p>
          <p className="text-sm text-maligai-maroon/70 tamil-text">
            {isListening ? 'பேசுங்கள்...' : 'குரல் தேடல்'}
          </p>
        </motion.button>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="அரிசி, எண்ணெய், காய்கறிகள்..."
            className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20 tamil-text"
          />
        </div>
      </div>

      {/* Banners */}
      <div className="px-4 py-4">
        <div className="space-y-3">
          {banners.map((banner, idx) => (
            <motion.div
              key={idx}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`${banner.bgColor} text-white p-5 rounded-maligai-lg shadow-maligai`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg mb-1">{banner.title}</h3>
                  <p className="text-sm tamil-text opacity-90">{banner.titleTamil}</p>
                  <p className="text-xs opacity-75 mt-1">{banner.subtitle}</p>
                </div>
                <Gift size={40} className="opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Choose Store */}
      <div className="px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl text-maligai-maroon">Choose Your Trusted Store</h2>
            <p className="text-sm tamil-text text-gray-600">உங்கள் நம்பகமான கடை</p>
          </div>
        </div>

        <div className="space-y-3">
          {stores.map((store, idx) => (
            <motion.button
              key={store.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * idx }}
              onClick={() => navigate(`/customer/store/${store.id}`)}
              className="w-full bg-white rounded-maligai-lg shadow-maligai hover:shadow-maligai-md transition-all p-4"
            >
              <div className="flex gap-4">
                <img 
                  src={store.image} 
                  alt={store.name}
                  className="w-24 h-24 object-cover rounded-maligai"
                />
                <div className="flex-1 text-left">
                  <h3 className="text-lg text-maligai-maroon mb-1">{store.name}</h3>
                  <p className="text-sm tamil-text text-gray-600 mb-2">{store.nameTamil}</p>
                  
                  <div className="flex flex-wrap gap-3 text-xs text-gray-600">
                    <div className="flex items-center gap-1">
                      <Star size={14} className="text-maligai-yellow fill-maligai-yellow" />
                      <span>{store.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Navigation size={14} />
                      <span>{store.distance}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{store.deliveryTime}</span>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500 mt-2">{store.area}</p>
                </div>
                <ChevronRight size={20} className="text-gray-400 self-center" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Quick Action - Parent Care */}
      <div className="px-4 py-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/customer/parent-care')}
          className="w-full bg-gradient-to-r from-pink-50 to-red-50 border-2 border-pink-200 rounded-maligai-lg p-4 shadow-maligai"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-pink-100 rounded-full">
              <Heart size={24} className="text-pink-600" />
            </div>
            <div className="text-left flex-1">
              <h3 className="text-maligai-maroon">Parent Care Mode</h3>
              <p className="text-sm tamil-text text-gray-600">குடும்பத்திற்கு அனுப்பு</p>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </div>
        </motion.button>
      </div>

      <CustomerBottomNav />
    </div>
  );
}