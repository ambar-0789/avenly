import React, { createContext, useContext, useState, useEffect } from 'react';

const AccessibilityContext = createContext(null);

export const AccessibilityProvider = ({ children }) => {
  const [reducedMotion, setReducedMotion] = useState(() => {
    const saved = localStorage.getItem('av_reduced_motion');
    if (saved !== null) return JSON.parse(saved);
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [highContrast, setHighContrast] = useState(false);

  const [dyslexiaFont, setDyslexiaFont] = useState(() => {
    const saved = localStorage.getItem('av_dyslexia_font');
    if (saved !== null) return JSON.parse(saved);
    return false;
  });

  const [sensoryMode, setSensoryMode] = useState(() => {
    return localStorage.getItem('av_sensory_mode') || 'normal'; // 'normal' | 'calm' | 'minimal'
  });

  const [textSize, setTextSize] = useState(() => {
    return localStorage.getItem('av_text_size') || 'md'; // 'sm' | 'md' | 'lg' | 'xl'
  });

  // Reset persisted high-contrast on load so app returns to default colors.
  useEffect(() => {
    localStorage.removeItem('av_high_contrast');
    setHighContrast(false);
    document.documentElement.removeAttribute('data-theme');
  }, []);

  // Apply properties to HTML element
  useEffect(() => {
    const root = document.documentElement;
    
    // Theme theme settings
    if (highContrast) {
      root.setAttribute('data-theme', 'high-contrast');
    } else {
      root.removeAttribute('data-theme');
    }

    // Dyslexia class
    if (dyslexiaFont) {
      root.classList.add('dyslexic-font');
    } else {
      root.classList.remove('dyslexic-font');
    }

    // Reduced motion class
    if (reducedMotion) {
      root.classList.add('force-reduced-motion');
    } else {
      root.classList.remove('force-reduced-motion');
    }

    // Sizing attributes
    root.setAttribute('data-text-size', textSize);
    root.setAttribute('data-sensory-mode', sensoryMode);

    // Save changes
    localStorage.setItem('av_reduced_motion', JSON.stringify(reducedMotion));
    localStorage.setItem('av_high_contrast', JSON.stringify(highContrast));
    localStorage.setItem('av_dyslexia_font', JSON.stringify(dyslexiaFont));
    localStorage.setItem('av_sensory_mode', sensoryMode);
    localStorage.setItem('av_text_size', textSize);
  }, [reducedMotion, highContrast, dyslexiaFont, sensoryMode, textSize]);

  return (
    <AccessibilityContext.Provider value={{
      reducedMotion, setReducedMotion,
      highContrast, setHighContrast,
      dyslexiaFont, setDyslexiaFont,
      sensoryMode, setSensoryMode,
      textSize, setTextSize
    }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
