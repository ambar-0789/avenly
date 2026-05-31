import React from 'react';
import './StepIndicatorBar.css';

export const StepIndicatorBar = ({ 
  currentStep, 
  totalSteps, 
  steps = [],
  accentColor = '#f08080',
  showLabels = true 
}) => {
  const progressPercentage = ((currentStep - 1) / (totalSteps - 1)) * 100;

  return (
    <div className="step-indicator-bar" style={{ '--accent-color': accentColor }}>
      {/* Progress Track */}
      <div className="step-progress-track">
        <div className="step-progress-bg" />
        <div 
          className="step-progress-fill" 
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      {/* Step Circles */}
      <div className="step-circles">
        {[...Array(totalSteps)].map((_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;
          const isUpcoming = stepNumber > currentStep;

          return (
            <div key={stepNumber} className="step-circle-wrapper">
              <div
                className={`step-circle ${
                  isCompleted 
                    ? 'completed' 
                    : isActive 
                      ? 'active' 
                      : 'upcoming'
                }`}
              >
                {isCompleted ? (
                  <span className="step-check">✓</span>
                ) : (
                  <span className="step-number">{stepNumber}</span>
                )}
              </div>
              {showLabels && steps[index] && (
                <span className={`step-label ${isActive ? 'active' : ''}`}>
                  {steps[index]}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Step Info */}
      {steps.length > 0 && (
        <div className="step-info">
          <span className="step-current">Step {currentStep} of {totalSteps}</span>
          <span className="step-name">{steps[currentStep - 1]}</span>
        </div>
      )}
    </div>
  );
};
