import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Phone, ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';

export function CustomerLogin() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [loading, setLoading] = useState(false);

  const handleSendOTP = () => {
    if (phone.length === 10) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setStep('otp');
      }, 1000);
    }
  };

  const handleVerifyOTP = () => {
    if (otp.length === 4) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        navigate('/customer/name-setup');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col">
      <div className="bg-maligai-maroon text-white p-6 pb-12">
        <h1 className="text-2xl mb-2">Welcome!</h1>
        <p className="tamil-text text-lg opacity-90">வணக்கம்!</p>
      </div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex-1 px-6 -mt-6"
      >
        <div className="bg-white rounded-maligai-lg shadow-maligai-lg p-6">
          {step === 'phone' ? (
            <>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-maligai-yellow rounded-full">
                  <Phone size={24} className="text-maligai-maroon" />
                </div>
                <div>
                  <h2 className="text-lg text-maligai-maroon">Enter Mobile Number</h2>
                  <p className="text-sm text-gray-600 tamil-text">மொபைல் எண்</p>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm text-gray-600 mb-2">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="px-4 py-3 bg-gray-100 rounded-maligai-sm border border-gray-300">
                    +91
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="98765 43210"
                    className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded-maligai-sm focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20 text-lg"
                    maxLength={10}
                  />
                </div>
              </div>

              <Button
                onClick={handleSendOTP}
                disabled={phone.length !== 10 || loading}
                className="w-full"
                size="lg"
              >
                {loading ? 'Sending...' : 'Send OTP'}
                {!loading && <ArrowRight size={20} />}
              </Button>
            </>
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-lg text-maligai-maroon mb-2">Enter OTP</h2>
                <p className="text-sm text-gray-600 tamil-text">
                  OTP அனுப்பப்பட்டது +91 {phone}
                </p>
              </div>

              <div className="mb-6">
                <div className="flex gap-3 justify-center">
                  {[0, 1, 2, 3].map((i) => (
                    <input
                      key={i}
                      type="text"
                      maxLength={1}
                      value={otp[i] || ''}
                      onChange={(e) => {
                        const newOtp = otp.split('');
                        newOtp[i] = e.target.value;
                        setOtp(newOtp.join(''));
                        if (e.target.value && i < 3) {
                          const nextInput = e.target.nextElementSibling as HTMLInputElement;
                          nextInput?.focus();
                        }
                      }}
                      className="w-14 h-14 text-center text-2xl bg-gray-50 border-2 border-gray-300 rounded-maligai focus:outline-none focus:border-maligai-maroon focus:ring-2 focus:ring-maligai-maroon/20"
                    />
                  ))}
                </div>
              </div>

              <Button
                onClick={handleVerifyOTP}
                disabled={otp.length !== 4 || loading}
                className="w-full"
                size="lg"
              >
                {loading ? 'Verifying...' : 'Verify & Continue'}
                {!loading && <ArrowRight size={20} />}
              </Button>

              <button
                onClick={() => setStep('phone')}
                className="w-full mt-4 text-sm text-maligai-maroon hover:underline"
              >
                Change number
              </button>
            </>
          )}
        </div>

        <p className="text-center text-xs text-gray-500 mt-6">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </motion.div>
    </div>
  );
}
