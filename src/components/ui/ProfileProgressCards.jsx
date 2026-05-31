import React from 'react';
import { CheckCircle, Clock, User } from 'lucide-react';
import './ProfileProgressCards.css';

export const ProfileProgressCards = ({
  userName,
  completedSteps = [],
  totalSteps = 4,
  stepLabels = ['Personal Info', 'Preferences', 'Subjects', 'Confirmation'],
  accentColor = '#f08080',
  variant = 'parent' // 'parent' | 'guardian' | 'teacher'
}) => {
  const progressPercentage = (completedSteps.length / totalSteps) * 100;
  const isComplete = completedSteps.length === totalSteps;

  return (
    <div className="profile-progress-container" style={{ '--accent-color': accentColor }}>
      {/* Main Progress Card */}
      <div className="progress-main-card">
        <div className="progress-header">
          <div className="progress-avatar">
            <User size={32} color="white" />
          </div>
          <div className="progress-info">
            <h3 className="progress-name">{userName || 'User'}</h3>
            <span className="progress-status">
              {isComplete ? '✓ Profile Complete' : `${completedSteps.length} of ${totalSteps} steps`}
            </span>
          </div>
        </div>

        <div className="progress-bar-wrapper">
          <div className="progress-bar-bg" />
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progressPercentage}%` }}
          />
          <span className="progress-percentage">{Math.round(progressPercentage)}%</span>
        </div>

        <div className="progress-steps">
          {stepLabels.map((label, index) => {
            const stepNum = index + 1;
            const isCompleted = completedSteps.includes(stepNum);
            const isCurrent = !isComplete && stepNum === completedSteps.length + 1;

            return (
              <div 
                key={stepNum} 
                className={`step-item ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
              >
                <div className="step-marker">
                  {isCompleted ? (
                    <CheckCircle size={18} color="white" />
                  ) : (
                    <span className="step-number">{stepNum}</span>
                  )}
                </div>
                <span className="step-label">{label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Status Information */}
      <div className="progress-info-grid">
        <div className="info-card info-stats">
          <div className="info-icon">📊</div>
          <div className="info-content">
            <span className="info-label">Completion Status</span>
            <span className="info-value">{Math.round(progressPercentage)}%</span>
          </div>
        </div>

        <div className="info-card info-time">
          <div className="info-icon">⏱️</div>
          <div className="info-content">
            <span className="info-label">Time to Complete</span>
            <span className="info-value">{totalSteps * 2} mins</span>
          </div>
        </div>

        <div className="info-card info-steps">
          <div className="info-icon">✓</div>
          <div className="info-content">
            <span className="info-label">Steps Completed</span>
            <span className="info-value">{completedSteps.length}/{totalSteps}</span>
          </div>
        </div>
      </div>

      {/* Completion Message */}
      {isComplete && (
        <div className="completion-message">
          <div className="celebration-emoji">🎉</div>
          <h4>Profile Complete!</h4>
          <p>Your profile has been successfully created. You're all set to start learning!</p>
        </div>
      )}
    </div>
  );
};
