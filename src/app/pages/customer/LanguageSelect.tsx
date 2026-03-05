import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Languages } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export function LanguageSelect() {
  const navigate = useNavigate();
  const { setLanguage } = useApp();

  const handleLanguageSelect = (lang: 'tamil' | 'english') => {
    setLanguage(lang);
    navigate('/customer/login');
  };

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-maligai-yellow rounded-full mb-4">
            <Languages size={40} className="text-maligai-maroon" />
          </div>
          <h2 className="text-2xl text-maligai-maroon mb-2">Choose Language</h2>
          <p className="tamil-text text-xl text-gray-600">மொழியைத் தேர்ந்தெடுக்கவும்</p>
        </div>

        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleLanguageSelect('tamil')}
            className="w-full p-6 bg-white rounded-maligai-lg shadow-maligai-md border-2 border-maligai-maroon hover:shadow-maligai-lg transition-all"
          >
            <div className="text-2xl tamil-text text-maligai-maroon mb-1">தமிழ்</div>
            <div className="text-sm text-gray-600">Tamil (Recommended)</div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleLanguageSelect('english')}
            className="w-full p-6 bg-white rounded-maligai-lg shadow-maligai border-2 border-gray-200 hover:border-maligai-maroon hover:shadow-maligai-md transition-all"
          >
            <div className="text-2xl text-maligai-maroon mb-1">English</div>
            <div className="text-sm text-gray-600">ஆங்கிலம்</div>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
