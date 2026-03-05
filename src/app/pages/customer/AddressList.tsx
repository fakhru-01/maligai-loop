import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Plus, Home } from 'lucide-react';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { AddressCard } from '../../components/AddressCard';
import { useApp } from '../../context/AppContext';
import { CustomerBottomNav } from '../../components/CustomerBottomNav';

export function AddressList() {
  const navigate = useNavigate();
  const { userAddresses, currentAddress, setCurrentAddress } = useApp();

  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col pb-28">
      <Header title="My Addresses" titleTamil="என் முகவரிகள்" showBack />

      <div className="flex-1 overflow-auto px-4 py-6">
        <div className="max-w-md mx-auto space-y-3 mb-20">
          {userAddresses.map((address, idx) => (
            <motion.div
              key={address.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <AddressCard
                address={address}
                selected={currentAddress?.id === address.id}
                onClick={() => {
                  setCurrentAddress(address);
                  navigate('/customer/home');
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Address Button */}
      <div className="fixed bottom-4 left-4 right-4">
        <Button
          onClick={() => navigate('/customer/address-setup')}
          variant="secondary"
          className="w-full shadow-maligai-lg"
          size="lg"
        >
          <Plus size={20} />
          Add New Address
        </Button>
      </div>
      
      <CustomerBottomNav />
    </div>
  );
}