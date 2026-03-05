import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Heart, ThumbsUp } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { useApp } from '../../context/AppContext';

export function RatingPage() {
  const navigate = useNavigate();
  const { currentOrder } = useApp();
  const [riderRating, setRiderRating] = useState(0);
  const [storeRating, setStoreRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      navigate('/customer/home');
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-maligai-offwhite flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="p-6 bg-maligai-green rounded-full mb-4">
            <ThumbsUp size={48} className="text-white" />
          </div>
        </motion.div>
        <h2 className="text-2xl text-maligai-maroon mb-2">Thank You!</h2>
        <p className="tamil-text text-lg text-gray-600">நன்றி!</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <Header title="Rate Experience" titleTamil="மதிப்பீடு" />

      <div className="flex-1 overflow-auto px-4 py-6">
        <div className="max-w-md mx-auto space-y-6">
          {/* Rider Rating */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100"
                alt="Rider"
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h3 className="text-maligai-maroon">Rate Karthik</h3>
                <p className="text-sm tamil-text text-gray-600">கார்த்திக்கை மதிப்பிடுங்கள்</p>
              </div>
            </div>
            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5].map(star => (
                <motion.button
                  key={star}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setRiderRating(star)}
                >
                  <Star 
                    size={40} 
                    className={star <= riderRating ? 'text-maligai-yellow fill-maligai-yellow' : 'text-gray-300'}
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Store Rating */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <div className="mb-4">
              <h3 className="text-maligai-maroon">Rate {currentOrder?.storeName}</h3>
              <p className="text-sm tamil-text text-gray-600">கடையை மதிப்பிடுங்கள்</p>
            </div>
            <div className="flex gap-2 justify-center">
              {[1, 2, 3, 4, 5].map(star => (
                <motion.button
                  key={star}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setStoreRating(star)}
                >
                  <Star 
                    size={40} 
                    className={star <= storeRating ? 'text-maligai-yellow fill-maligai-yellow' : 'text-gray-300'}
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Feedback */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-maligai-lg shadow-maligai p-6"
          >
            <label className="block text-sm text-gray-700 mb-2">
              Additional Feedback (Optional)
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Tell us about your experience..."
              rows={4}
              className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20 resize-none"
            />
          </motion.div>

          <Button
            onClick={handleSubmit}
            disabled={riderRating === 0 || storeRating === 0}
            className="w-full"
            size="lg"
          >
            Submit Rating
          </Button>
        </div>
      </div>
    </div>
  );
}
