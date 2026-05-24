
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary';
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, className = "", variant = 'primary', href }) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 rounded-lg font-bold transition-all transform hover:scale-[1.02] active:scale-[0.98] text-center shadow-lg";
  const variants = {
    primary: "bg-[#250B40] text-white hover:bg-[#321252]",
    secondary: "bg-[#E6DEEE] text-[#250B40] hover:bg-[#D8CDE8]"
  };

  const fullClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={fullClassName}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={fullClassName}>
      {children}
    </button>
  );
};
