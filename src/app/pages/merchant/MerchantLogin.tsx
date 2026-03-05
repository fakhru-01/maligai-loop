import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Store, Lock, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';

export function MerchantLogin() {
  const navigate = useNavigate();
  const [storeId, setStoreId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (storeId && password) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/merchant/dashboard');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <div className="bg-maligai-maroon text-white p-6 pb-12">
        <h1 className="text-2xl mb-2">Merchant Login</h1>
        <p className="tamil-text text-lg opacity-90">கடை உள்நுழைவு</p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex-1 px-6 -mt-6"
      >
        <div className="bg-white rounded-maligai-lg shadow-maligai-lg p-6 max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-maligai-yellow rounded-full">
              <Store size={28} className="text-maligai-maroon" />
            </div>
            <div>
              <h2 className="text-lg text-maligai-maroon">Welcome Back</h2>
              <p className="text-sm text-gray-600 tamil-text">மீண்டும் வரவேற்கிறோம்</p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Store ID</label>
              <input
                type="text"
                value={storeId}
                onChange={(e) => setStoreId(e.target.value)}
                placeholder="e.g., NACH001"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
              />
            </div>
          </div>

          <Button
            onClick={handleLogin}
            disabled={!storeId || !password || loading}
            className="w-full"
            size="lg"
          >
            {loading ? 'Logging in...' : 'Login'}
            {!loading && <ArrowRight size={20} />}
          </Button>

          <button className="w-full mt-4 text-sm text-maligai-maroon hover:underline">
            Forgot Password?
          </button>
        </div>
      </motion.div>
    </div>
  );
}
