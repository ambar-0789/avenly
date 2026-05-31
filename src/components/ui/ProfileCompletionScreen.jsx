import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Sparkles } from 'lucide-react';
import './ProfileCompletionScreen.css';

export const ProfileCompletionScreen = ({ 
  title = 'Profile Created Successfully!',
  userName = 'User',
  role = 'parent', // 'parent' | 'teacher' | 'guardian'
  onContinue,
  imageSrc = null,
  message = 'Your profile has been successfully created. You\'re all set to start!'
}) => {
  const navigate = useNavigate();

  const handleContinue = () => {
    if (onContinue) {
      onContinue();
    } else if (role === 'parent') {
      navigate('/guardian/dashboard');
    } else if (role === 'teacher') {
      navigate('/teacher/dashboard');
    }
  };

  const roleMessages = {
    parent: 'Welcome to your parenting dashboard! Monitor your child\'s learning journey.',
    teacher: 'Welcome to your teacher dashboard! Start monitoring student engagement.',
    guardian: 'Welcome! You\'re now part of the Avenly learning community.',
  };

  return (
    <div className="profile-completion-screen">
      {/* Animated Background */}
      <div className="completion-background">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      {/* Content */}
      <div className="completion-content">
        {/* Success Icon */}
        <div className="completion-icon-wrapper">
          <div className="completion-icon-bg" />
          <CheckCircle2 className="completion-icon" size={80} />
          <Sparkles className="completion-sparkle" size={40} />
        </div>

        {/* Title */}
        <h1 className="completion-title">{title}</h1>

        {/* User Greeting */}
        <p className="completion-greeting">
          Welcome, <strong>{userName}!</strong>
        </p>

        {/* Profile Image (if provided) */}
        {imageSrc && (
          <div className="completion-image-wrapper">
            <img src={imageSrc} alt="Profile" className="completion-image" />
          </div>
        )}

        {/* Message */}
        <p className="completion-message">
          {roleMessages[role] || message}
        </p>

        {/* Action Button */}
        <button 
          onClick={handleContinue}
          className="completion-button"
        >
          Continue to Dashboard
          <span className="button-arrow">→</span>
        </button>

        {/* Celebration Elements */}
        <div className="celebration-text">
          🎉 ✨ 🎊
        </div>
      </div>
    </div>
  );
};
