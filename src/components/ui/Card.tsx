import React, { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'transparent';
}

const Card = ({ children, className, variant = 'default' }: CardProps) => {
  const baseClasses = 'rounded-lg p-6';
  
  const variants = {
    default: 'bg-white border border-gray-200 shadow-sm',
    elevated: 'bg-white border border-gray-200 shadow-md',
    transparent: 'bg-transparent border border-gray-200',
  };

  return (
    <div className={cn(baseClasses, variants[variant], className)}>
      {children}
    </div>
  );
};

export default Card;