
import React, { useState, useEffect } from 'react';
import { TopNav, InstructionsModal } from '../WordWoods';

export default function HomeScreen({
  onStart,
  onShowInstructions,
  earnedBadgeIds,
  onViewBadges,
}) {

  // ── FIREFLY ROW LETTERS ───────────────────────────────────────
  const fireflyColors = [
    'var(--gold)',
    'var(--vowel)',
    'var(--consonant)',
    'var(--gold)',
    'var(--vowel)',
  ];

  return (
    <div style={{ width: '100%', maxWidth: 520, zIndex: 1 }}>

      {/* ── TOP NAV ── only shows Help on home */}
      <div className="top-nav" style={{ justifyContent: 'flex-end' }}>
        <button className="nav-btn" onClick={onShowInstructions}>
          📖 How to Play
        </button>
      </div>

      <div className="screen-card" style={{ textAlign: 'center' }}>

        {/* ── LOGO ── */}
        <div style={{ marginBottom: 14 }}>
          <div
            style={{
              width:        80,
              height:       80,
              borderRadius: '16px',
              background:   'linear-gradient(135deg, rgba(0,229,255,0.1), rgba(179,136,255,0.1))',
              border:       '1px solid rgba(0,229,255,0.3)',
              display:      'flex',
              alignItems:   'center',
              justifyContent: 'center',
              margin:       '0 auto 16px',
              color:        'var(--gold)',
              boxShadow:    '0 0 32px rgba(0,229,255,0.15)',
              transform:    'rotate(45deg)',
            }}
          >
            <div style={{ transform: 'rotate(-45deg)', fontSize: '2rem', fontFamily: 'var(--fh)', fontWeight: 600 }}>C W</div>
          </div>

          {/* ── TITLE ── */}
          <h1
            style={{
              fontFamily:           'var(--fh)',
              fontSize:             'clamp(2.4rem, 8vw, 3.4rem)',
              background:           'linear-gradient(135deg, #45a29e, #66fcf1, #c5c6c7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor:  'transparent',
              backgroundClip:       'text',
              lineHeight:           1,
              marginBottom:         6,
            }}
          >
            Cosmic Words
          </h1>

          {/* ── TAGLINE ── */}
          <p style={{
            fontSize:     '0.92rem',
            color:        'var(--muted)',
            fontWeight:   500,
            marginBottom: 0,
            letterSpacing: '1px'
          }}>
            POWER UP THE SPACESHIP
          </p>
        </div>

        {/* ── FIREFLY DOTS ROW ── */}
        <div style={{
          display:        'flex',
          justifyContent: 'center',
          gap:            8,
          margin:         '16px 0',
        }}>
          {fireflyColors.map((color, i) => (
            <div
              key={i}
              style={{
                width:        10,
                height:       10,
                borderRadius: '50%',
                background:   color,
                boxShadow:    `0 0 8px ${color}`,
                animation:    `fireflyBounce 1.6s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
        <style>{`
          @keyframes fireflyBounce {
            0%,100% { transform: translateY(0)    scale(1);   opacity:.7; }
            50%      { transform: translateY(-9px) scale(1.3); opacity:1;  }
          }
        `}</style>

        {/* ── FEATURE CHIPS ── */}
        <div style={{
          display:             'grid',
          gridTemplateColumns: '1fr 1fr',
          gap:                 12,
          margin:              '24px 0 32px',
        }}>
          {[
            { icon: '⟡', text: 'Engage Crystals'  },
            { icon: '◬', text: 'Power Engine'  },
            { icon: '◈', text: '3 Galaxies'    },
            { icon: '✦', text: 'Earn Badges' },
          ].map(({ icon, text }) => (
            <div
              key={text}
              style={{
                background:   'rgba(255,255,255,0.02)',
                border:       '1px solid rgba(255,255,255,0.06)',
                borderRadius: 'var(--r-md)',
                padding:      '14px 10px',
                fontSize:     '0.75rem',
                color:        'var(--muted)',
                fontWeight:   600,
                textAlign:    'center',
                letterSpacing: '1px',
                textTransform: 'uppercase'
              }}
            >
              <span style={{ fontSize: '1.25rem', display: 'block', marginBottom: 6, color: 'var(--gold)' }}>
                {icon}
              </span>
              {text}
            </div>
          ))}
        </div>

        {/* ── BADGE TEASER ── */}
        {earnedBadgeIds.length > 0 && (
          <div
            onClick={onViewBadges}
            style={{
              background:   'rgba(0,229,255,0.05)',
              border:       '1px solid rgba(0,229,255,0.15)',
              borderRadius: 'var(--r-md)',
              padding:      '12px 16px',
              marginBottom: 20,
              cursor:       'pointer',
              fontSize:     '0.8rem',
              color:        'var(--gold)',
              fontWeight:   600,
              letterSpacing: '0.5px'
            }}
          >
            ✦ You have {earnedBadgeIds.length} badge
            {earnedBadgeIds.length > 1 ? 's' : ''}! Tap to view →
          </div>
        )}

        {/* ── CTA BUTTONS ── */}
        <div className="flex-col-center">
          <button
            className="btn btn-primary btn-block"
            onClick={onStart}
          >
            INITIATE LAUNCH
          </button>

          <button
            className="btn btn-ghost"
            onClick={onShowInstructions}
          >
            SYSTEM MANUAL
          </button>

          {earnedBadgeIds.length > 0 && (
            <button className="btn btn-ghost" onClick={onViewBadges}>
              BADGE REGISTRY ({earnedBadgeIds.length})
            </button>
          )}
        </div>

        {/* ── FOOTER LEGEND ── */}
        <div style={{
          marginTop:  24,
          fontSize:   '0.7rem',
          color:      'var(--muted)',
          lineHeight: 1.8,
          textTransform: 'uppercase',
          letterSpacing: '1px'
        }}>
          <span style={{color: 'var(--vowel)'}}>■</span> Magenta Crystals = Vowels
          <br/>
          <span style={{color: 'var(--consonant)'}}>■</span> Cyan Crystals = Consonants
        </div>

      </div>
    </div>
  );
}
