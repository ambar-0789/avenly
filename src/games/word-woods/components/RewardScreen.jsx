// ═══════════════════════════════════════════════════════════════
//  RewardScreen.js — Level completion celebration
// ═══════════════════════════════════════════════════════════════

import React, { useEffect, useState } from 'react';
import { TopNav } from '../WordWoods';
import { BADGES } from '../data/levels';

function CelebrationParticles() {
  const particles = [
    { color: 'var(--gold)',      tx: 'translate(-55px,-65px)' },
    { color: 'var(--vowel)',     tx: 'translate(55px, -65px)' },
    { color: 'var(--consonant)', tx: 'translate(-75px,-15px)' },
    { color: 'var(--gold)',      tx: 'translate(75px, -15px)' },
    { color: 'var(--vowel)',     tx: 'translate(-45px, 55px)' },
    { color: 'var(--consonant)', tx: 'translate(45px,  55px)' },
    { color: 'var(--gold)',      tx: 'translate(-20px,-85px)' },
    { color: 'var(--vowel)',     tx: 'translate(20px, -85px)' },
  ];

  return (
    <>
      <style>{`
        @keyframes celebBurst {
          0%   { transform: translate(0,0) scale(1.2); opacity: 1; }
          100% { transform: var(--ctx) scale(0);       opacity: 0; }
        }
      `}</style>
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', height: 0 }}>
        {particles.map((p, i) => (
          <div
            key={i}
            style={{
              position:     'absolute',
              top:          0,
              width:        10,
              height:       10,
              borderRadius: '50%',
              background:   p.color,
              boxShadow:    `0 0 8px ${p.color}`,
              '--ctx':      p.tx,
              animation:    `celebBurst 0.8s ease-out ${i * 0.07}s forwards`,
              pointerEvents:'none',
            }}
          />
        ))}
      </div>
    </>
  );
}

function BadgeAward({ badge }) {
  const [glow, setGlow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setGlow(true), 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ textAlign: 'center', margin: '16px 0 24px' }}>
      <div className={`badge-emblem large ${glow ? 'glowing' : ''}`} style={{
        transition: 'all 0.6s',
        boxShadow: glow ? 'inset 0 0 40px rgba(0,229,255,0.4), 0 0 60px rgba(0,229,255,0.2)' : 'inset 0 0 20px rgba(0,229,255,0.1)',
        borderColor: glow ? 'var(--gold)' : 'rgba(0,229,255,0.3)',
      }}>
        {badge.emoji}
      </div>
      <div style={{ fontFamily: 'var(--fh)', fontSize: '1.4rem', color: 'var(--gold)', marginTop: 16, letterSpacing: '1px', fontWeight: 600 }}>
        {badge.name}
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 500, marginTop: 4, letterSpacing: '0.5px' }}>
        {badge.desc}
      </div>
      <div style={{
        display:      'inline-block',
        background:   'rgba(0,229,255,0.1)',
        border:       '1px solid rgba(0,229,255,0.4)',
        color:        'var(--gold)',
        borderRadius: 'var(--r-md)',
        padding:      '6px 16px',
        fontSize:     '0.75rem',
        fontWeight:   600,
        marginTop:    12,
        letterSpacing: '2px',
        animation:    'fadeSlideUp .4s cubic-bezier(.16,1,.3,1) .5s both',
      }}>
        NEW BADGE ACQUIRED
      </div>
    </div>
  );
}

function CompletedWordsRow({ level, wordsCompleted }) {
  return (
    <div>
      <div style={{
        fontSize:      '0.7rem',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        color:         'var(--muted)',
        fontWeight:    600,
        textAlign:     'center',
        marginBottom:  12,
      }}>
        SEQUENCE LOG
      </div>
      <div className="brewed-row">
        {level.words.slice(0, wordsCompleted).map((w, i) => (
          <div key={i} className="brewed-chip" style={{ animationDelay: `${i * 0.1}s` }}>
            {w.word}
          </div>
        ))}
        {level.words.slice(wordsCompleted).map((w, i) => (
          <div
            key={`un-${i}`}
            className="brewed-chip"
            style={{ opacity: 0.25, filter: 'grayscale(1)', animationDelay: `${(wordsCompleted + i) * 0.1}s` }}
          >
            {'_ '.repeat(w.word.length).trim()}
          </div>
        ))}
      </div>
    </div>
  );
}

function BadgesStrip({ earnedBadgeIds }) {
  if (earnedBadgeIds.length === 0) return null;
  return (
    <div style={{
      background:   'rgba(255,255,255,0.02)',
      border:       '1px solid rgba(255,255,255,0.05)',
      borderRadius: 'var(--r-md)',
      padding:      '16px',
      marginBottom: 16,
    }}>
      <div style={{
        fontSize:      '0.7rem',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        color:         'var(--gold)',
        fontWeight:    600,
        textAlign:     'center',
        marginBottom:  12,
      }}>
        BADGE REGISTRY
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        {BADGES.map(b => {
          const earned = earnedBadgeIds.includes(b.id);
          return (
            <div
              key={b.id}
              title={b.name}
              style={{ textAlign: 'center', opacity: earned ? 1 : 0.2, transition: 'opacity .3s' }}
            >
              <div className="badge-emblem" style={{ width: 48, height: 48, fontSize: '1rem', margin: '0 auto' }}>
                {earned ? b.emoji : '·'}
              </div>
              <span style={{ fontSize: '0.62rem', color: earned ? 'var(--gold)' : 'var(--muted)', fontWeight: 600, display: 'block', marginTop: 6, letterSpacing: '0.5px' }}>
                {b.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function RewardScreen({
  level,
  wordsCompleted,
  earnedBadgeIds,
  onPlayAgain,
  onLevels,
  onHome,
  onViewBadges,
}) {
  const badge       = BADGES.find(b => b.levelId === level.id);
  const isPerfect   = wordsCompleted >= level.words.length;
  const isLastLevel = level.id === 3;

  const titles = [
    'SECTOR CLEARED',
    'MISSION SUCCESS',
    'MAXIMUM POWER',
    'SYSTEM OPTIMAL',
  ];
  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setTitleIdx(i => (i + 1) % titles.length);
    }, 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ width: '100%', maxWidth: 520, zIndex: 1 }}>

      <TopNav onHome={onHome} onInstructions={null} centerLabel="SECTOR CLEARED" />

      <div className="screen-card" style={{ textAlign: 'center' }}>

        <CelebrationParticles />

        <h2 style={{
          fontFamily:           'var(--fh)',
          fontSize:             'clamp(1.5rem,5vw,1.8rem)',
          color:                'var(--cream)',
          marginBottom:         12,
          minHeight:            '2.2rem',
          transition:           'opacity .3s',
          letterSpacing:        '2px',
        }}>
          {titles[titleIdx]}
        </h2>

        <p style={{ fontSize: '0.86rem', color: 'var(--muted)', fontWeight: 500, marginBottom: 20, letterSpacing: '0.5px' }}>
          POWER LEVEL:{' '}
          <span style={{ color: 'var(--gold)', fontSize: '1rem', fontWeight: 600 }}>{wordsCompleted}</span>
          {' '}OF{' '}
          <span style={{ color: 'var(--cream)', fontWeight: 600 }}>{level.words.length}</span>
          {' '}—{' '}
          <span style={{ color: 'var(--gold)' }}>{level.name}</span>
        </p>

        {badge && isPerfect && <BadgeAward badge={badge} />}

        {!isPerfect && (
          <div style={{
            background:   'rgba(255,255,255,0.02)',
            border:       '1px solid rgba(255,255,255,0.05)',
            borderRadius: 'var(--r-md)',
            padding:      '12px 16px',
            marginBottom: 20,
            fontSize:     '0.84rem',
            color:        'var(--muted)',
            fontWeight:   500,
          }}>
            SYSTEM ALERT: Power all {level.words.length} nodes to unlock{' '}
            <span style={{ color: 'var(--gold)', fontWeight: 600 }}>{badge?.name}</span> badge.
          </div>
        )}

        <div className="divider" />
        <CompletedWordsRow level={level} wordsCompleted={wordsCompleted} />
        <div className="divider" />
        <BadgesStrip earnedBadgeIds={earnedBadgeIds} />

        <div className="hud-box" style={{ marginBottom: 20 }}>
          <div className="hud-title">SYSTEM ANALYSIS</div>
          <div className="hud-text">
            {isPerfect && isLastLevel
              ? <span>All sectors operational. <strong>Galaxy secured.</strong> Excellent work, Commander.</span>
              : isPerfect
              ? <span><strong>Optimal performance.</strong> Proceed to next sector.</span>
              : <span>Sub-optimal power levels detected. <strong>Retry sequence</strong> to maximize output.</span>
            }
          </div>
        </div>

        <div className="flex-col-center">
          {isPerfect && !isLastLevel && (
            <button className="btn btn-primary btn-block" onClick={onLevels} style={{ fontSize: '1.1rem' }}>
              PROCEED TO NEXT SECTOR
            </button>
          )}
          {isPerfect && isLastLevel && (
            <button className="btn btn-primary btn-block" onClick={onLevels} style={{ fontSize: '1.1rem' }}>
              MISSION ACCOMPLISHED
            </button>
          )}
          <button className="btn btn-success btn-block" onClick={onPlayAgain}>
            RESTART SEQUENCE
          </button>
          <button className="btn btn-ghost btn-block" onClick={onViewBadges}>
            BADGE REGISTRY
            {earnedBadgeIds.length > 0 && (
              <span style={{
                background: 'var(--gold)', color: '#05050A', borderRadius: '999px',
                padding: '2px 10px', fontSize: '0.75rem', fontWeight: 700, marginLeft: 8,
              }}>
                {earnedBadgeIds.length}
              </span>
            )}
          </button>
          <button className="btn btn-ghost btn-block" onClick={onLevels}>SYSTEM MAP</button>
          <button className="btn btn-ghost" onClick={onHome} style={{ fontSize: '0.84rem' }}>
            RETURN TO BASE
          </button>
        </div>

      </div>
    </div>
  );
}
