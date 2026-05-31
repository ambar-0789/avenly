import React from 'react';

export const StepIndicator = ({ currentStep, totalSteps, steps = [] }) => {
  return (
    <div className="w-full flex flex-col items-center gap-3 select-none">
      {/* Horizontal step line */}
      <div className="flex items-center justify-between w-full max-w-md relative">
        <div className="absolute left-0 right-0 top-1/2 h-1 bg-gray-150 -translate-y-1/2 rounded-full -z-10" />
        <div 
          className="absolute left-0 top-1/2 h-1 bg-calm-primary -translate-y-1/2 rounded-full -z-10 transition-all duration-300"
          style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
        />
        
        {[...Array(totalSteps)].map((_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;
          
          return (
            <div
              key={stepNumber}
              className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300
                ${isCompleted 
                  ? 'bg-calm-primary border-calm-primary text-white' 
                  : isActive 
                    ? 'bg-white border-calm-primary text-calm-primary shadow-sm scale-110' 
                    : 'bg-white border-gray-200 text-calm-muted'
                }`}
              aria-current={isActive ? 'step' : undefined}
            >
              {isCompleted ? '✓' : stepNumber}
            </div>
          );
        })}
      </div>
      
      {steps.length > 0 && (
        <span className="text-xs font-bold text-calm-muted uppercase tracking-wider">
          Step {currentStep} of {totalSteps}: {steps[currentStep - 1]}
        </span>
      )}
    </div>
  );
};
