import React from 'react';
import { MapPin } from 'lucide-react';
import type { Address } from '../data/stores';

interface AddressCardProps {
  address: Address;
  onClick?: () => void;
  selected?: boolean;
}

export function AddressCard({ address, onClick, selected }: AddressCardProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-maligai border-2 transition-all ${
        selected 
          ? 'border-maligai-maroon bg-maligai-yellow/20' 
          : 'border-gray-200 hover:border-maligai-maroon/30'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-full ${selected ? 'bg-maligai-maroon' : 'bg-gray-100'}`}>
          <MapPin size={20} className={selected ? 'text-white' : 'text-gray-600'} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-maligai-maroon">{address.label}</span>
            {selected && (
              <span className="px-2 py-0.5 bg-maligai-maroon text-white text-xs rounded-full">
                Selected
              </span>
            )}
          </div>
          <p className="text-sm text-gray-700">{address.house}</p>
          <p className="text-sm text-gray-600">{address.landmark}</p>
          <p className="text-sm text-gray-600">{address.area}</p>
          <p className="text-sm text-gray-500 mt-1">{address.phone}</p>
        </div>
      </div>
    </button>
  );
}
