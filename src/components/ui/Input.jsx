import React from 'react';

export const Input = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  helperText,
  className = '',
  required = false,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label 
          htmlFor={inputId} 
          className="text-sm font-semibold text-calm-muted select-none"
        >
          {label} {required && <span className="text-red-500" aria-hidden="true">*</span>}
        </label>
      )}
      
      <input
        type={type}
        id={inputId}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        aria-invalid={!!error}
        aria-describedby={`${error ? errorId : ''} ${helperText ? helperId : ''}`.trim() || undefined}
        className={`w-full px-4 py-3 rounded-xl border bg-white text-calm-text outline-none transition-all duration-200
          ${error 
            ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-100' 
            : 'border-calm-border focus:border-calm-primary focus:ring-3 focus:ring-red-500/10'
          }`}
        {...props}
      />
      
      {error && (
        <span id={errorId} className="text-xs font-medium text-red-500" role="alert">
          {error}
        </span>
      )}
      
      {helperText && !error && (
        <span id={helperId} className="text-xs text-calm-light">
          {helperText}
        </span>
      )}
    </div>
  );
};
