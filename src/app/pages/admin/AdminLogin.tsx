import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Lock, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';

export function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);

  const handleLogin = () => {
    if (email && password) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/admin/dashboard');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-maligai-offwhite to-gray-100 flex items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md"
      >
        <div className="bg-white rounded-maligai-lg shadow-maligai-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-block p-4 bg-maligai-maroon rounded-full mb-4">
              <Lock size={40} className="text-white" />
            </div>
            <h1 className="text-2xl text-maligai-maroon mb-2">Admin Login</h1>
            <p className="text-sm tamil-text text-gray-600">நிர்வாக உள்நுழைவு</p>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-gray-600 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@maligailoop.com"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-600 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
              />
            </div>
          </div>

          <Button
            onClick={handleLogin}
            disabled={!email || !password || loading}
            className="w-full"
            size="lg"
          >
            {loading ? 'Logging in...' : 'Login to Dashboard'}
            {!loading && <ArrowRight size={20} />}
          </Button>

          <button 
            onClick={() => navigate('/')}
            className="w-full mt-4 text-sm text-maligai-maroon hover:underline"
          >
            ← Back to App Selector
          </button>
        </div>
      </motion.div>
    </div>
  );
}
