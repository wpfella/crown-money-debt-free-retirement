
import React, { useState, useEffect } from 'react';
import { Button } from './Button';

interface StickyCTAProps {
  onCTAClick: () => void;
}

export const StickyCTA: React.FC<StickyCTAProps> = ({ onCTAClick }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 500px
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-[#E6DEEE] z-[90] md:hidden animate-in fade-in slide-in-from-bottom duration-300 shadow-[0_-10px_30px_rgba(37,11,64,0.1)]">
      <Button onClick={onCTAClick} className="w-full text-lg uppercase tracking-tight py-4">
        See if you qualify to do the same →
      </Button>
    </div>
  );
};
