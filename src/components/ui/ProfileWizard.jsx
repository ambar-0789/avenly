import React from 'react';
import { Card } from './Card';
import { Button } from './Button';
import { StepIndicator } from './StepIndicator';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const ProfileWizard = ({
  currentStep,
  totalSteps,
  stepLabels = [],
  onBack,
  onNext,
  onComplete,
  isNextDisabled = false,
  nextLabel = 'Next Step',
  completeLabel = 'Build Profile',
  children
}) => {
  const handleNextClick = (e) => {
    if (currentStep === totalSteps) {
      onComplete(e);
    } else {
      onNext(e);
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-[calc(100vh-140px)]">
      <Card variant="elevated" className="w-full bg-white p-8 md:p-10 rounded-[2.5rem] border border-calm-border/10">
        {/* Step Indicator Header */}
        <div className="mb-10">
          <StepIndicator 
            currentStep={currentStep} 
            totalSteps={totalSteps} 
            steps={stepLabels} 
          />
        </div>

        {/* Form Body Container */}
        <div className="min-h-[300px] mb-10">
          {children}
        </div>

        {/* Wizard Controls */}
        <div className="flex justify-between items-center border-t border-gray-100 pt-6">
          <Button
            onClick={onBack}
            variant="ghost"
            disabled={currentStep === 1}
            className="flex items-center gap-2 rounded-xl"
          >
            <ArrowLeft size={16} />
            <span>Back</span>
          </Button>

          <Button
            onClick={handleNextClick}
            disabled={isNextDisabled}
            variant="primary"
            className="flex items-center gap-2 rounded-2xl px-8 shadow-sm"
          >
            <span>{currentStep === totalSteps ? completeLabel : nextLabel}</span>
            {currentStep !== totalSteps && <ArrowRight size={16} />}
          </Button>
        </div>
      </Card>
    </main>
  );
};
