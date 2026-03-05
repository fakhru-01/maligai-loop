import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShoppingBag, Store } from 'lucide-react';

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/customer/language-select');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-gradient-to-br from-maligai-maroon to-[#5A1529] flex flex-col items-center justify-center px-6 text-white"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
        className="mb-8"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-maligai-yellow rounded-full blur-2xl opacity-30 animate-pulse"></div>
          <div className="relative bg-white/10 backdrop-blur-sm p-8 rounded-full">
            <ShoppingBag size={80} strokeWidth={1.5} />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center"
      >
        <h1 className="text-4xl mb-2 tracking-wide">Maligai Loop</h1>
        <p className="text-2xl tamil-text mb-8 text-maligai-yellow">மலிகை லூப்</p>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-xl tamil-text leading-relaxed"
        >
          உங்கள் ஊரு மளிகை<br />உங்கள் வீட்டுக்கு
        </motion.p>
        <p className="text-sm opacity-75 mt-2">Your Local Grocery at Your Doorstep</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 text-center"
      >
        <p className="text-sm opacity-60">Ramanathapuram & Paramakudi</p>
      </motion.div>
    </motion.div>
  );
}
