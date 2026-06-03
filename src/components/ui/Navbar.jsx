import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAccessibility } from './AccessibilityProvider';
import { Settings, Eye, Sliders, Menu, X, Check, Sun, Moon } from 'lucide-react';
import BlobMini from '../BlobMini';

export const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const {
    reducedMotion, setReducedMotion,
    highContrast, setHighContrast,
    dyslexiaFont, setDyslexiaFont,
    sensoryMode, setSensoryMode,
    textSize, setTextSize
  } = useAccessibility();

  const role = sessionStorage.getItem('av_role');
  const dashboardPath = role ? `/${role}/dashboard` : null;

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-calm-border/30 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-calm-primary rounded-xl px-1">
          <BlobMini />
          <span className="font-extrabold text-2xl tracking-tight text-calm-text">
            Avenly
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          <Link to="/" className="font-semibold text-calm-muted hover:text-calm-primary transition-colors">
            Home
          </Link>
          
          {dashboardPath && (
            <Link to={dashboardPath} className="font-semibold text-calm-muted hover:text-calm-primary transition-colors">
              Dashboard
            </Link>
          )}

          <button
            onClick={() => setShowSettings(!showSettings)}
            className="flex items-center gap-2 font-semibold text-calm-muted hover:text-calm-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-calm-primary px-3 py-1.5 rounded-xl bg-gray-50 border border-gray-150"
            aria-expanded={showSettings}
            aria-label="Accessibility settings"
          >
            <Sliders size={18} />
            <span>Customize</span>
          </button>

          {role ? (
            <button
              onClick={() => {
                sessionStorage.clear();
                navigate('/');
              }}
              className="bg-gray-150 text-calm-text font-bold px-5 py-2.5 rounded-2xl hover:bg-gray-200 transition-colors"
            >
              Log Out
            </button>
          ) : (
            <Link
              to="/signin"
              className="bg-calm-primary text-white font-bold px-6 py-2.5 rounded-2xl hover:bg-calm-primary-hover shadow-sm transition-all"
            >
              Sign Up
            </Link>
          )}
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-xl text-calm-muted hover:text-calm-primary bg-gray-50 border border-gray-150"
            aria-label="Customize accessibility"
          >
            <Sliders size={20} />
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-calm-text hover:text-calm-primary focus:outline-none"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-calm-border/20 flex flex-col gap-4">
          <Link to="/" onClick={() => setIsOpen(false)} className="font-bold text-calm-text px-2 py-1">
            Home
          </Link>
          {dashboardPath && (
            <Link to={dashboardPath} onClick={() => setIsOpen(false)} className="font-bold text-calm-text px-2 py-1">
              Dashboard
            </Link>
          )}
          {role ? (
            <button
              onClick={() => {
                sessionStorage.clear();
                setIsOpen(false);
                navigate('/');
              }}
              className="w-full text-left font-bold text-red-500 px-2 py-1"
            >
              Log Out
            </button>
          ) : (
            <Link
              to="/signin"
              onClick={() => setIsOpen(false)}
              className="inline-block text-center bg-calm-primary text-white font-bold px-6 py-3 rounded-2xl"
            >
              Sign Up
            </Link>
          )}
        </div>
      )}

      {/* Accessibility Control Drawer (Dropdown/Modal card) */}
      {showSettings && (
        <div className="absolute right-6 top-20 bg-white dark:bg-zinc-900 border-2 border-calm-primary/20 shadow-lg rounded-[2rem] p-6 w-[340px] md:w-[380px] z-50 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-800 pb-3 mb-4">
            <h3 className="font-bold text-lg text-calm-text flex items-center gap-2">
              <Eye className="text-calm-primary" size={20} /> Customize Learning
            </h3>
            <button 
              onClick={() => setShowSettings(false)}
              className="text-calm-light hover:text-calm-text font-bold"
              aria-label="Close customizer"
            >
              Close
            </button>
          </div>

          <div className="space-y-4">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-sm text-calm-text block">High Contrast</span>
                <span className="text-[11px] text-calm-light">Dark text on white backdrops</span>
              </div>
              <button
                onClick={() => setHighContrast(!highContrast)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${highContrast ? 'bg-black' : 'bg-gray-200'}`}
                aria-label="Toggle High Contrast"
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${highContrast ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Dyslexia Friendly Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-sm text-calm-text block">Dyslexia Support</span>
                <span className="text-[11px] text-calm-light">Wider letter spacing & heavy-base fonts</span>
              </div>
              <button
                onClick={() => setDyslexiaFont(!dyslexiaFont)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${dyslexiaFont ? 'bg-calm-primary' : 'bg-gray-200'}`}
                aria-label="Toggle Dyslexia font"
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${dyslexiaFont ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Reduced Motion Toggle */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-sm text-calm-text block">Reduce Motion</span>
                <span className="text-[11px] text-calm-light">Pauses background floats and spins</span>
              </div>
              <button
                onClick={() => setReducedMotion(!reducedMotion)}
                className={`w-12 h-6 rounded-full p-1 transition-colors ${reducedMotion ? 'bg-calm-primary' : 'bg-gray-200'}`}
                aria-label="Toggle reduced motion"
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${reducedMotion ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Text Sizing Scale */}
            <div className="space-y-1.5 pt-1.5 border-t border-gray-100 dark:border-zinc-800">
              <span className="font-bold text-sm text-calm-text block">Text Sizing</span>
              <div className="grid grid-cols-4 gap-2">
                {['sm', 'md', 'lg', 'xl'].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setTextSize(sz)}
                    className={`py-1.5 text-xs font-bold rounded-xl border-2 transition-all capitalize
                      ${textSize === sz 
                        ? 'bg-calm-primary/10 border-calm-primary text-calm-primary font-black' 
                        : 'border-gray-100 hover:border-gray-300 text-calm-muted'
                      }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Sensory Calm Level */}
            <div className="space-y-1.5 pt-1.5 border-t border-gray-100 dark:border-zinc-800">
              <span className="font-bold text-sm text-calm-text block">Sensory Profile</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'normal', label: 'Default' },
                  { id: 'calm', label: 'Calming' },
                  { id: 'minimal', label: 'Minimalist' }
                ].map((profile) => (
                  <button
                    key={profile.id}
                    onClick={() => setSensoryMode(profile.id)}
                    className={`py-2 text-xs font-bold rounded-xl border-2 transition-all
                      ${sensoryMode === profile.id 
                        ? 'bg-calm-primary/10 border-calm-primary text-calm-primary font-black' 
                        : 'border-gray-100 hover:border-gray-300 text-calm-muted'
                      }`}
                  >
                    {profile.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
