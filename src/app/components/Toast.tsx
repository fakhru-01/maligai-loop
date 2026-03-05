import React from 'react';
import { CheckCircle, XCircle, AlertCircle, Info } from 'lucide-react';
import { motion } from 'motion/react';

interface ToastProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  messageTamil?: string;
}

export function Toast({ type, message, messageTamil }: ToastProps) {
  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle,
    info: Info
  };

  const colors = {
    success: 'bg-maligai-green text-white',
    error: 'bg-red-500 text-white',
    warning: 'bg-orange-500 text-white',
    info: 'bg-blue-500 text-white'
  };

  const Icon = icons[type];

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      className={`fixed top-4 left-4 right-4 z-[100] ${colors[type]} px-4 py-3 rounded-maligai-lg shadow-maligai-lg flex items-center gap-3`}
    >
      <Icon size={24} />
      <div className="flex-1">
        <p className="text-sm">{message}</p>
        {messageTamil && <p className="text-xs opacity-90 tamil-text">{messageTamil}</p>}
      </div>
    </motion.div>
  );
}
