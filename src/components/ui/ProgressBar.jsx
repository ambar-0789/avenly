import React from 'react';

export const ProgressBar = ({
  value = 0,
  max = 100,
  label = 'Progress',
  showLabel = false,
  className = '',
  color = 'primary', // 'primary' | 'secondary' | 'success'
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const colors = {
    primary: 'bg-calm-primary',
    secondary: 'bg-calm-secondary',
    success: 'bg-green-500'
  };

  return (
    <div className={`w-full flex flex-col gap-1 ${className}`}>
      {showLabel && (
        <div className="flex justify-between text-xs font-semibold text-calm-muted">
          <span>{label}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      
      <div 
        role="progressbar"
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        className="w-full h-3 bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden"
      >
        <div 
          className={`h-full rounded-full transition-all duration-300 ${colors[color]}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
