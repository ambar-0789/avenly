// ═══════════════════════════════════════════════════════════════
//  ProgressScreen.js — Shown between words within a level
// ═══════════════════════════════════════════════════════════════

import React, { useEffect, useState } from 'react';
import { TopNav } from '../WordWoods';

function StarRating({ count = 3 }) {
  const [lit, setLit] = useState(0);

  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      i++;
      setLit(i);
      if (i >= count) clearInterval(t);
    }, 300);
    return () => clearInterval(t);
  }, [count]);

  return (
    <div className="stars-row">
      {Array.from({ length: 3 }, (_, i) => (
        <span
          key={i}
          className={`star ${i < lit ? 'lit' : ''}`}
          style={{ animationDelay: `${i * 0.3}s` }}
        >
          {i < lit ? '⭐' : '☆'}
        </span>
      ))}
    </div>
  );
}

function BrewedWordDisplay({ word, phonemes }) {
  return (
    <div style={{
      display:        'flex',
      alignItems:     'center',
      justifyContent: 'center',
      gap:            6,
      flexWrap:       'wrap',
      margin:         '14px 0',
    }}>
      {phonemes.map((ph, i) => {
        const vowelSet = new Set(['a','e','i','o','u']);
        const isV      = vowelSet.has(ph.toLowerCase()[0]);
        return (
          <div
            key={i}
            style={{
              width:          40,
              height:         40,
              borderRadius:   '50%',
              background:     isV
                ? 'radial-gradient(circle at 35% 35%, #ffad8a, #ff6b35)'
                : 'radial-gradient(circle at 35% 35%, #a8f0ec, #4ecdc4)',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              fontFamily:     'var(--fh)',
              fontSize:       ph.length > 1 ? '0.72rem' : '1rem',
              color:          '#fff',
              boxShadow:      isV
                ? '0 4px 10px #ff6b3544'
                : '0 4px 10px #4ecdc444',
              animation:      `pop .3s cubic-bezier(.34,1.56,.64,1) ${i * 0.08}s both`,
            }}
          >
            {ph}
          </div>
        );
      })}

      <span style={{ color: 'var(--muted)', fontSize: '1.1rem', padding: '0 2px' }}>
        →
      </span>

      <div style={{
        background:   '#f5a62318',
        border:       '1.5px solid #f5a62840',
        borderRadius: '999px',
        padding:      '7px 18px',
        fontFamily:   'var(--fh)',
        fontSize:     '1.25rem',
        color:        'var(--cream)',
        animation:    `pop .4s cubic-bezier(.34,1.56,.64,1) ${phonemes.length * 0.08 + 0.1}s both`,
      }}>
        {word}
      </div>
    </div>
  );
}

export default function ProgressScreen({
  level,
  wordIndex,
  wordsCompleted,
  lastMessage,
  onContinue,
  onHome,
  onLevels,
  onShowInstructions,
}) {
  const currentWord = level.words[wordIndex];
  const totalWords  = level.words.length;
  const pct         = Math.round((wordsCompleted / totalWords) * 100);
  const wordsLeft   = totalWords - wordsCompleted;
  const isLastWord  = wordsCompleted >= totalWords;

  const levelMsg = () => {
    if (pct <= 25) return "Great first brew! The forest glows! 🌱";
    if (pct <= 50) return "Halfway there — Ollie is cheering! 🦉";
    if (pct <= 75) return "So close! The lantern shines bright! 🏮";
    return "Almost done! One final spell! ✨";
  };

  return (
    <div style={{ width: '100%', maxWidth: 520, zIndex: 1 }}>

      <TopNav
        onHome={onHome}
        onInstructions={onShowInstructions}
        centerLabel={`${level.icon} ${level.name}`}
      />

      <div className="screen-card">

        <div style={{ textAlign: 'center', fontSize: '3.2rem', animation: 'badgeSpin .5s cubic-bezier(.34,1.56,.64,1) both', marginBottom: 4 }}>
          🎉
        </div>

        {lastMessage && (
          <div className="feedback-msg success" style={{ fontSize: '1.05rem', marginBottom: 4 }}>
            {lastMessage}
          </div>
        )}

        <StarRating count={3} />

        <BrewedWordDisplay
          word={currentWord.word}
          phonemes={currentWord.phonemes}
        />

        <div className="divider" />

        <div className="progress-wrap">
          <div className="progress-row">
            <span>Level progress</span>
            <span>{wordsCompleted} / {totalWords} words</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div style={{
          textAlign:    'center',
          fontSize:     '0.84rem',
          color:        'var(--muted)',
          fontWeight:   700,
          margin:       '10px 0 16px',
          background:   '#ffffff07',
          borderRadius: 'var(--r-md)',
          padding:      '9px 12px',
          border:       '1px solid #ffffff0c',
        }}>
          {levelMsg()}
          {!isLastWord && (
            <div style={{ marginTop: 4, color: 'var(--gold)' }}>
              {wordsLeft} word{wordsLeft > 1 ? 's' : ''} left in this clearing!
            </div>
          )}
        </div>

        <div className="ollie-box">
          <div className="ollie-avatar">🦉</div>
          <div className="ollie-text">
            {isLastWord
              ? <span>You've brewed <strong>all the words!</strong> Time for your reward! 🏅</span>
              : <span>Ready for the <strong>next spell?</strong> The forest is waiting! 🌿</span>
            }
          </div>
        </div>

        <div className="flex-col-center" style={{ marginTop: 4 }}>
          <button className="btn btn-primary btn-block" onClick={onContinue}>
            {isLastWord ? '🏆 Claim Reward!' : '➡️ Next Word!'}
          </button>

          <button className="btn btn-ghost" onClick={onLevels} style={{ fontSize: '0.86rem' }}>
            🗺️ Back to Forest Map
          </button>
        </div>

      </div>
    </div>
  );
}
