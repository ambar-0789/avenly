import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Wind, Sparkles } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

export const FocusTimer = () => {
  const [minutes, setMinutes] = useState(15);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [breatheState, setBreatheState] = useState('Ready'); // 'Inhale' | 'Hold' | 'Exhale' | 'Ready'
  const [totalSeconds, setTotalSeconds] = useState(15 * 60);
  const intervalRef = useRef(null);

  useEffect(() => {
    setTotalSeconds(minutes * 60 + seconds);
  }, [minutes, seconds]);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsActive(false);
            handleTimerComplete();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive]);

  const handleTimerComplete = () => {
    setIsBreak(!isBreak);
    if (!isBreak) {
      // Completed focus session
      setMinutes(5); // 5 minute break
      setSeconds(0);
      triggerConfetti();
    } else {
      // Completed break session
      setMinutes(15); // Back to focus
      setSeconds(0);
    }
  };

  const triggerConfetti = () => {
    import('canvas-confetti').then((confetti) => {
      confetti.default({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    });
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setMinutes(15);
    setSeconds(0);
    setBreatheState('Ready');
  };

  // Format display time
  const displayMin = Math.floor(totalSeconds / 60);
  const displaySec = totalSeconds % 60;
  const timeString = `${displayMin.toString().padStart(2, '0')}:${displaySec.toString().padStart(2, '0')}`;

  // Breathing loop for breaks
  useEffect(() => {
    let breatheTimer;
    if (isBreak && isActive) {
      const runBreathingCycle = () => {
        setBreatheState('Inhale');
        breatheTimer = setTimeout(() => {
          setBreatheState('Hold');
          breatheTimer = setTimeout(() => {
            setBreatheState('Exhale');
            breatheTimer = setTimeout(runBreathingCycle, 4000);
          }, 4000);
        }, 4000);
      };
      runBreathingCycle();
    } else {
      setBreatheState('Ready');
    }
    return () => clearTimeout(breatheTimer);
  }, [isBreak, isActive]);

  return (
    <Card className="w-full flex flex-col items-center text-center gap-5 relative overflow-hidden">
      {/* Decorative floating bubble */}
      <div className="absolute -top-10 -right-10 w-24 h-24 bg-calm-primary/5 rounded-full blur-xl" />

      <div>
        <h3 className="font-extrabold text-lg text-calm-text flex items-center justify-center gap-1.5">
          {isBreak ? (
            <span className="flex items-center gap-1.5 text-teal-600">
              <Wind size={20} className="animate-pulse" /> Calming Break
            </span>
          ) : (
            <span className="flex items-center gap-1.5 text-calm-primary">
              <Sparkles size={20} /> Focus Booster
            </span>
          )}
        </h3>
        <p className="text-xs text-calm-muted">
          {isBreak ? 'Follow the breathing balloon' : 'Focus on your active quests'}
        </p>
      </div>

      {/* Main Display Area */}
      <div className="relative w-36 h-36 flex items-center justify-center">
        {/* Breathing visualization (Expanding bubble during break) */}
        {isBreak && isActive ? (
          <div 
            className={`absolute rounded-full bg-teal-500/10 border border-teal-500/20 transition-all duration-[4000ms] ease-in-out
              ${breatheState === 'Inhale' ? 'w-36 h-36 scale-110' : ''}
              ${breatheState === 'Hold' ? 'w-36 h-36 scale-110 bg-teal-500/20' : ''}
              ${breatheState === 'Exhale' ? 'w-24 h-24 scale-90' : ''}
              ${breatheState === 'Ready' ? 'w-28 h-28 scale-100' : ''}
            `}
          />
        ) : (
          <div className="absolute inset-0 rounded-full border-4 border-dashed border-gray-150 animate-[spin_60s_linear_infinite]" />
        )}

        <div className="z-10 flex flex-col items-center">
          <span className="font-mono text-3xl font-black text-calm-text select-none">
            {timeString}
          </span>
          {isBreak && isActive && (
            <span className="text-[10px] uppercase tracking-widest font-black text-teal-600 mt-1 animate-pulse">
              {breatheState}
            </span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-2 w-full justify-center">
        <Button
          onClick={toggleTimer}
          variant={isBreak ? 'secondary' : 'primary'}
          className="rounded-full w-12 h-12 p-0 flex items-center justify-center shadow-md"
          ariaLabel={isActive ? 'Pause timer' : 'Start timer'}
        >
          {isActive ? <Pause size={18} /> : <Play size={18} />}
        </Button>
        
        <Button
          onClick={resetTimer}
          variant="ghost"
          className="rounded-full w-12 h-12 p-0 flex items-center justify-center bg-gray-50 border border-gray-150"
          ariaLabel="Reset timer"
        >
          <RotateCcw size={18} />
        </Button>
      </div>

      {/* Preset time picker buttons */}
      {!isActive && !isBreak && (
        <div className="flex gap-2">
          {[5, 10, 15, 25].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => {
                setMinutes(preset);
                setSeconds(0);
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl border transition-all
                ${minutes === preset 
                  ? 'bg-calm-primary/10 border-calm-primary text-calm-primary' 
                  : 'bg-gray-50 border-gray-100 hover:border-gray-200 text-calm-muted'
                }`}
            >
              {preset}m
            </button>
          ))}
        </div>
      )}
    </Card>
  );
};
