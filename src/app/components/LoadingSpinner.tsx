import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

export function LoadingSpinner({ size = 'md' }: LoadingSpinnerProps) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4'
  };

  return (
    <div className="flex items-center justify-center p-8">
      <div className={`${sizes[size]} border-maligai-maroon border-t-transparent rounded-full animate-spin`}></div>
    </div>
  );
}

export function LoadingScreen({ message }: { message?: string }) {
  return (
    <div className="min-h-screen bg-maligai-offwhite flex flex-col items-center justify-center">
      <LoadingSpinner size="lg" />
      {message && <p className="mt-4 text-maligai-maroon">{message}</p>}
    </div>
  );
}
