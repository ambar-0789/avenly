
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
              width:        100,
              height:       100,
              borderRadius: '50%',
              background:   'radial-gradient(circle at 40% 35%, #ff8c00, #5c3300)',
              display:      'flex',
              alignItems:   'center',
              justifyContent: 'center',
              margin:       '0 auto 12px',
              fontSize:     '3rem',
              boxShadow:    '0 0 36px #f5a62350, 0 0 0 8px #f5a62315',
              animation:    'logoWobble 3s ease-in-out infinite',
            }}
          >
            🌳
          </div>

          {/* Inject logo wobble keyframe */}
          <style>{`
            @keyframes logoWobble {
              0%,100% { transform: rotate(-3deg) scale(1);    }
              25%      { transform: rotate(3deg)  scale(1.04); }
              50%      { transform: rotate(-2deg) scale(1.02); }
              75%      { transform: rotate(2deg)  scale(1.04); }
            }
          `}</style>

          {/* ── TITLE ── */}
          <h1
            style={{
              fontFamily:           'var(--fh)',
              fontSize:             'clamp(2.4rem, 8vw, 3.4rem)',
              background:           'linear-gradient(135deg, #f5a623, #ff6b35, #ffcd6b)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor:  'transparent',
              backgroundClip:       'text',
              lineHeight:           1,
              marginBottom:         6,
            }}
          >
            WordWoods
          </h1>

          {/* ── TAGLINE ── */}
          <p style={{
            fontSize:     '0.92rem',
            color:        'var(--muted)',
            fontWeight:   700,
            marginBottom: 0,
          }}>
            Light up every word! ✨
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
          gap:                 8,
          margin:              '14px 0 20px',
        }}>
          {[
            { icon: '🍄', text: 'Click glowbottles'  },
            { icon: '🏮', text: 'Light the lantern'  },
            { icon: '📈', text: '3 forest levels'    },
            { icon: '🏅', text: 'Earn forest badges' },
          ].map(({ icon, text }) => (
            <div
              key={text}
              style={{
                background:   '#ffffff08',
                border:       '1px solid #ffffff10',
                borderRadius: 'var(--r-md)',
                padding:      '10px 8px',
                fontSize:     '0.78rem',
                color:        'var(--muted)',
                fontWeight:   700,
                textAlign:    'center',
              }}
            >
              <span style={{ fontSize: '1.25rem', display: 'block', marginBottom: 3 }}>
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
              background:   '#f5a62312',
              border:       '1.5px solid #f5a62330',
              borderRadius: 'var(--r-md)',
              padding:      '10px 14px',
              marginBottom: 14,
              cursor:       'pointer',
              fontSize:     '0.86rem',
              color:        'var(--gold)',
              fontWeight:   700,
            }}
          >
            🏅 You have {earnedBadgeIds.length} badge
            {earnedBadgeIds.length > 1 ? 's' : ''}! Tap to view →
          </div>
        )}

        {/* ── CTA BUTTONS ── */}
        <div className="flex-col-center">
          <button
            className="btn btn-primary btn-block"
            onClick={onStart}
            style={{ fontSize: '1.2rem', padding: '14px 32px' }}
          >
            🌿 Enter the Woods!
          </button>

          <button
            className="btn btn-ghost"
            onClick={onShowInstructions}
          >
            Read Instructions
          </button>

          {earnedBadgeIds.length > 0 && (
            <button className="btn btn-ghost" onClick={onViewBadges}>
              🏅 My Badges ({earnedBadgeIds.length})
            </button>
          )}
        </div>

        {/* ── FOOTER LEGEND ── */}
        <div style={{
          marginTop:  20,
          fontSize:   '0.74rem',
          color:      'var(--muted)',
          lineHeight: 1.7,
        }}>
          🔴 Warm bottles = vowels
          &nbsp;·&nbsp;
          🔵 Cool bottles = consonants
          <br />
          Click them in the right order to brew a word!
        </div>

      </div>
    </div>
  );
}
