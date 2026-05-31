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
    <div style={{ display: 'flex', gap: 12, justifyContent: 'center', margin: '16px 0' }}>
      {Array.from({ length: 3 }, (_, i) => (
        <div
          key={i}
          style={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            border: `2px solid ${i < lit ? 'var(--gold)' : 'rgba(255,255,255,0.1)'}`,
            background: i < lit ? 'var(--gold)' : 'transparent',
            boxShadow: i < lit ? '0 0 12px var(--gold)' : 'none',
            transition: 'all 0.4s cubic-bezier(.16,1,.3,1)',
            transitionDelay: `${i * 0.15}s`
          }}
        />
      ))}
    </div>
  );
}

function SpelledWordDisplay({ word, phonemes }) {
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
                ? 'var(--vowel)'
                : 'var(--consonant)',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              fontFamily:     'var(--fh)',
              fontSize:       ph.length > 1 ? '0.72rem' : '1rem',
              color:          '#fff',
              boxShadow:      isV
                ? '0 0 12px rgba(179,136,255,0.4)'
                : '0 0 12px rgba(0,229,255,0.4)',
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
        background:   'rgba(0,229,255,0.1)',
        border:       '1px solid rgba(0,229,255,0.3)',
        borderRadius: 'var(--r-md)',
        padding:      '8px 24px',
        fontFamily:   'var(--fh)',
        fontSize:     '1.4rem',
        color:        'var(--gold)',
        letterSpacing: '1px',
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
    if (pct <= 25) return "FLIGHT PATH SECURED. ENGINE STABLE.";
    if (pct <= 50) return "PROGRESS AT 50%. SYSTEMS NOMINAL.";
    if (pct <= 75) return "DESTINATION APPROACHING. PREPARE TO DOCK.";
    return "FINAL SEQUENCE INITIATED.";
  };

  return (
    <div style={{ width: '100%', maxWidth: 520, zIndex: 1 }}>

      <TopNav
        onHome={onHome}
        onInstructions={onShowInstructions}
        centerLabel={`${level.icon} ${level.name}`}
      />

      <div className="screen-card">

        <div style={{ textAlign: 'center', color: 'var(--gold)', fontSize: '2rem', marginBottom: 12 }}>
          ✦
        </div>

        {lastMessage && (
          <div className="feedback-msg success" style={{ fontSize: '1.05rem', marginBottom: 4 }}>
            {lastMessage}
          </div>
        )}

        <StarRating count={3} />

        <SpelledWordDisplay
          word={currentWord.word}
          phonemes={currentWord.phonemes}
        />

        <div className="divider" />

        <div className="progress-wrap">
          <div className="progress-row">
            <span>SEQUENCE PROGRESS</span>
            <span>{wordsCompleted} / {totalWords}</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <div style={{
          textAlign:    'center',
          fontSize:     '0.75rem',
          color:        'var(--gold)',
          fontWeight:   600,
          margin:       '16px 0 24px',
          background:   'rgba(0,229,255,0.05)',
          borderRadius: 'var(--r-md)',
          padding:      '12px',
          border:       '1px solid rgba(0,229,255,0.15)',
          letterSpacing: '1px'
        }}>
          {levelMsg()}
          {!isLastWord && (
            <div style={{ marginTop: 8, color: 'var(--muted)' }}>
              {wordsLeft} WORD{wordsLeft > 1 ? 'S' : ''} REMAINING
            </div>
          )}
        </div>

        <div className="hud-box">
          <div className="hud-title">SYSTEM STATUS</div>
          <div className="hud-text">
            {isLastWord
              ? <span>Sector fully powered. <strong>Reward unlocked.</strong> Proceed to claim.</span>
              : <span>Ready for next jump. <strong>Awaiting command.</strong></span>
            }
          </div>
        </div>

        <div className="flex-col-center" style={{ marginTop: 16 }}>
          <button className="btn btn-primary btn-block" onClick={onContinue}>
            {isLastWord ? 'CLAIM REWARD' : 'INITIATE JUMP'}
          </button>

          <button className="btn btn-ghost" onClick={onLevels} style={{ fontSize: '0.86rem' }}>
            SYSTEM MAP
          </button>
        </div>

      </div>
    </div>
  );
}
