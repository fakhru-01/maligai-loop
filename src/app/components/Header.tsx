import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  title: string;
  titleTamil?: string;
  showBack?: boolean;
  rightAction?: React.ReactNode;
  bgColor?: string;
}

export function Header({ title, titleTamil, showBack = false, rightAction, bgColor = 'bg-maligai-maroon' }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className={`${bgColor} text-white px-4 py-4 flex items-center justify-between sticky top-0 z-50 shadow-maligai-md`}>
      <div className="flex items-center gap-3 flex-1">
        {showBack && (
          <button 
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <div className="flex-1">
          <h1 className="text-lg">{title}</h1>
          {titleTamil && <p className="text-sm opacity-90 tamil-text">{titleTamil}</p>}
        </div>
      </div>
      {rightAction && <div>{rightAction}</div>}
    </header>
  );
}
