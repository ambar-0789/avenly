import React from 'react';

export const Card = ({
  children,
  onClick,
  variant = 'default', // 'default' | 'elevated' | 'flat' | 'outline'
  className = '',
  ...props
}) => {
  const isClickable = !!onClick;
  
  const baseStyles = 'rounded-3xl p-6 transition-all duration-200';
  
  const variants = {
    default: 'bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm',
    elevated: 'bg-white dark:bg-zinc-900 shadow-md hover:shadow-lg',
    flat: 'bg-gray-50 dark:bg-zinc-800/50',
    outline: 'bg-transparent border-2 border-gray-200 dark:border-zinc-700'
  };

  const clickableStyles = isClickable 
    ? 'cursor-pointer hover:translate-y-[-4px] focus:outline-none focus-visible:ring-3 focus-visible:ring-calm-primary' 
    : '';

  return (
    <div
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (isClickable && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick(e);
        }
      }}
      className={`${baseStyles} ${variants[variant]} ${clickableStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
