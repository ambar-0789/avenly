import React, { useState } from 'react';
import { Card } from './Card';
import { Smile, Sliders, BatteryCharging, Zap, Heart } from 'lucide-react';

const emotions = [
  { id: 'happy', label: 'Awesome', emoji: '😊', color: 'bg-green-50 text-green-600 border-green-200' },
  { id: 'focused', label: 'Ready', emoji: '🎯', color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { id: 'calm', label: 'Calm', emoji: '🧘', color: 'bg-teal-50 text-teal-600 border-teal-200' },
  { id: 'tired', label: 'Sleepy', emoji: '🥱', color: 'bg-yellow-50 text-yellow-600 border-yellow-200' },
  { id: 'anxious', label: 'Overwhelmed', emoji: '😰', color: 'bg-rose-50 text-rose-600 border-rose-200' },
];

export const EmotionCheckIn = () => {
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState('');

  const handleSelect = (id, label) => {
    setSelected(id);
    // Custom comforting feedback messages for each mood
    const responses = {
      happy: "That's wonderful! Let's channel that energy into learning! 🚀",
      focused: "Awesome flow state! You are ready to crush your missions today! 🧠",
      calm: "Perfect! A calm mind makes learning super smooth. 🌊",
      tired: "It's okay to feel sleepy. Let's take it slow. Remember to stretch! 🔋",
      anxious: "Take a deep breath. You are safe here. Let's do some quick breathing together. 🤍",
    };
    setMessage(responses[id]);
    sessionStorage.setItem('av_last_emotion', id);
  };

  return (
    <Card className="w-full">
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="font-extrabold text-lg text-calm-text">
            How are you feeling right now?
          </h3>
          <p className="text-xs text-calm-muted">
            Check-in to customize your workspace
          </p>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {emotions.map((emo) => {
            const isSelected = selected === emo.id;
            return (
              <button
                key={emo.id}
                type="button"
                onClick={() => handleSelect(emo.id, emo.label)}
                aria-pressed={isSelected}
                className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-calm-primary
                  ${isSelected 
                    ? `${emo.color} scale-105 font-bold shadow-sm` 
                    : 'bg-gray-50 border-transparent hover:border-gray-200 text-calm-muted'
                  }`}
              >
                <span className="text-2xl mb-1 select-none" role="img" aria-label={emo.label}>
                  {emo.emoji}
                </span>
                <span className="text-[10px] leading-tight font-semibold text-center hidden sm:block">
                  {emo.label}
                </span>
              </button>
            );
          })}
        </div>

        {message && (
          <div className="p-3.5 bg-calm-primary-light/50 border border-calm-primary/20 rounded-2xl text-sm font-semibold text-calm-text animate-in slide-in-from-bottom-2 duration-200">
            {message}
          </div>
        )}
      </div>
    </Card>
  );
};
