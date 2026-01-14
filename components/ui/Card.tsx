
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-brand-surface/50 backdrop-blur-lg border border-white/10 rounded-2xl shadow-lg p-6 transition-all duration-300 hover:border-white/20 hover:shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
