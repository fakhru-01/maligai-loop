import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { User, MapPin, Home, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';
import { Header } from '../../components/Header';

export function NameSetup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');

  const handleContinue = () => {
    if (name.trim()) {
      navigate('/customer/address-setup');
    }
  };

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Welcome" titleTamil="வரவேற்கிறோம்" />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex-1 px-6 py-8"
      >
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-maligai-yellow rounded-full">
              <User size={28} className="text-maligai-maroon" />
            </div>
            <div>
              <h2 className="text-xl text-maligai-maroon">What's your name?</h2>
              <p className="text-sm text-gray-600 tamil-text">உங்கள் பெயர்?</p>
            </div>
          </div>

          <div className="mb-8">
            <label className="block text-sm text-gray-600 mb-2 tamil-text">
              உங்கள் பெயரை உள்ளிடவும்
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-4 py-4 bg-white border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20 text-lg"
              autoFocus
            />
          </div>

          <Button
            onClick={handleContinue}
            disabled={!name.trim()}
            className="w-full"
            size="lg"
          >
            Continue
            <ArrowRight size={20} />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export function AddressSetup() {
  const navigate = useNavigate();
  const [house, setHouse] = useState('');
  const [landmark, setLandmark] = useState('');
  const [area, setArea] = useState('');
  const [label, setLabel] = useState('Home');
  const [loading, setLoading] = useState(false);
 const handleSave = () => {
  if (house && landmark && area) {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigate('/customer/home');
    }, 1000);
  }
};

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Add Address" titleTamil="முகவரியைச் சேர்க்கவும்" showBack />

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex-1 px-6 py-6 overflow-auto"
      >
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-maligai-green rounded-full">
              <MapPin size={28} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg text-maligai-maroon">Delivery Location</h2>
              <p className="text-sm text-gray-600 tamil-text">விநியோக இடம்</p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm text-gray-700 mb-2">
                House / Street Number
                <span className="tamil-text text-gray-500 ml-2">வீடு / தெரு எண்</span>
              </label>
              <input
                type="text"
                value={house}
                onChange={(e) => setHouse(e.target.value)}
                placeholder="e.g., 12/3A, Gandhi Street"
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Landmark
                <span className="tamil-text text-gray-500 ml-2">அடையாளம்</span>
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="e.g., Opposite Amman Temple"
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Area
                <span className="tamil-text text-gray-500 ml-2">பகுதி</span>
              </label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
              >
                <option value="">Select Area</option>
                <option value="Ramanathapuram">Ramanathapuram</option>
                <option value="Paramakudi">Paramakudi</option>
                <option value="Near Bus Stand">Near Bus Stand</option>
                <option value="Near Temple">Near Temple</option>
                <option value="Main Road">Main Road</option>
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-2">
                Save As
                <span className="tamil-text text-gray-500 ml-2">சேமி</span>
              </label>
              <div className="flex gap-3">
                {['Home', 'Amma House', 'Work', 'Other'].map((labelOption) => (
                  <button
                    key={labelOption}
                    onClick={() => setLabel(labelOption)}
                    className={`flex-1 px-4 py-2 rounded-maligai border-2 transition-all ${
                      label === labelOption
                        ? 'bg-maligai-maroon text-white border-maligai-maroon'
                        : 'bg-white text-gray-700 border-gray-200 hover:border-maligai-maroon'
                    }`}
                  >
                    {labelOption === 'Home' && <Home size={16} className="inline mr-1" />}
                    {labelOption}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button
            onClick={handleSave}
            disabled={!house || !landmark || !area || loading}
            className="w-full"
            size="lg"
          >
            {loading ? 'Saving...' : 'Save & Continue'}
            {!loading && <ArrowRight size={20} />}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
