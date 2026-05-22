import React from 'react';

export const SelectionCard = ({
  selected = false,
  onClick,
  title,
  subtitle,
  icon: Icon,
  badgeText,
  disabled = false,
  className = '',
  children,
  ...props
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={`relative w-full text-left p-5 rounded-3xl border-2 transition-all duration-200 focus:outline-none focus-visible:ring-3 focus-visible:ring-calm-primary select-none
        ${selected 
          ? 'bg-calm-primary-light/50 border-calm-primary text-calm-text shadow-md scale-[1.01]' 
          : 'bg-white border-gray-150 text-calm-text hover:border-calm-primary hover:scale-[1.01]'
        }
        ${disabled ? 'opacity-40 cursor-not-allowed hover:scale-100 border-gray-250' : ''}
        ${className}`}
      {...props}
    >
      {badgeText && (
        <span className="absolute top-4 right-4 bg-calm-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
          {badgeText}
        </span>
      )}
      
      <div className="flex items-center gap-4">
        {Icon && (
          <div className={`p-3 rounded-2xl transition-colors ${selected ? 'bg-calm-primary text-white' : 'bg-gray-100 text-calm-muted'}`}>
            <Icon size={24} strokeWidth={2.2} />
          </div>
        )}
        <div className="flex-1">
          <h3 className="font-bold text-base leading-snug">{title}</h3>
          {subtitle && <p className="text-xs text-calm-muted mt-0.5 leading-relaxed">{subtitle}</p>}
        </div>
      </div>
      
      {children && <div className="mt-4">{children}</div>}
    </button>
  );
};
