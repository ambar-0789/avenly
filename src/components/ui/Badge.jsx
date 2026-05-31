import React from 'react';

export const Badge = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'success' | 'warning' | 'info' | 'locked'
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider select-none';
  
  const variants = {
    primary: 'bg-calm-primary-light text-calm-primary',
    secondary: 'bg-gray-100 text-calm-muted',
    success: 'bg-green-150 text-green-700',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
    locked: 'bg-gray-200 text-gray-500 border border-dashed border-gray-300'
  };

  return (
    <span className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </span>
  );
};
