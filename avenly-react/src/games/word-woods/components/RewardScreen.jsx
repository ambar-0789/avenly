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
    <div style={{ textAlign: 'center', margin: '8px 0 14px' }}>
      <div style={{
        width:          110,
        height:         110,
        borderRadius:   '50%',
        border:         `3px solid ${glow ? 'var(--gold)' : '#f5a62330'}`,
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        margin:         '0 auto',
        transition:     'border-color .6s, box-shadow .6s',
        boxShadow:      glow ? '0 0 28px #f5a62355, 0 0 56px #f5a62322' : 'none',
        animation:      glow ? 'pulse .8s 2s ease-in-out 3' : undefined,
      }}>
        <span className="badge-emoji-big">{badge.emoji}</span>
      </div>
      <div style={{ fontFamily: 'var(--fh)', fontSize: '1.3rem', color: 'var(--gold)', marginTop: 10 }}>
        {badge.name}
      </div>
      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 700, marginTop: 3 }}>
        {badge.desc}
      </div>
      <div style={{
        display:      'inline-block',
        background:   'linear-gradient(135deg, var(--gold), var(--amber))',
        color:        '#1a0800',
        borderRadius: '999px',
        padding:      '3px 14px',
        fontSize:     '0.72rem',
        fontWeight:   900,
        marginTop:    8,
        animation:    'pop .4s cubic-bezier(.34,1.56,.64,1) .5s both',
      }}>
        ✨ NEW BADGE EARNED!
      </div>
    </div>
  );
}

function BrewedWordsRow({ level, wordsCompleted }) {
  return (
    <div>
      <div style={{
        fontSize:      '0.68rem',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        color:         'var(--muted)',
        fontWeight:    800,
        textAlign:     'center',
        marginBottom:  8,
      }}>
        🧪 Words you brewed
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
      background:   '#f5a62310',
      border:       '1.5px solid #f5a62828',
      borderRadius: 'var(--r-md)',
      padding:      '10px 12px',
      marginBottom: 12,
    }}>
      <div style={{
        fontSize:      '0.68rem',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        color:         'var(--gold)',
        fontWeight:    800,
        textAlign:     'center',
        marginBottom:  8,
      }}>
        🏅 Your badges so far
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        {BADGES.map(b => {
          const earned = earnedBadgeIds.includes(b.id);
          return (
            <div
              key={b.id}
              title={b.name}
              style={{ textAlign: 'center', opacity: earned ? 1 : 0.2, filter: earned ? 'none' : 'grayscale(1)', transition: 'opacity .3s' }}
            >
              <span style={{ fontSize: '2rem', display: 'block' }}>{earned ? b.emoji : '🔒'}</span>
              <span style={{ fontSize: '0.62rem', color: earned ? 'var(--gold)' : 'var(--muted)', fontWeight: 800, display: 'block', marginTop: 2 }}>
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
    '🎉 Level Complete!',
    '🌟 Amazing Work!',
    '🍄 Pure Forest Magic!',
    '✨ Brilliant Wizard!',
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

      <TopNav onHome={onHome} onInstructions={null} centerLabel="🏆 Level Complete!" />

      <div className="screen-card" style={{ textAlign: 'center' }}>

        <CelebrationParticles />

        <h2 style={{
          fontFamily:           'var(--fh)',
          fontSize:             'clamp(1.5rem,5vw,2rem)',
          background:           'linear-gradient(135deg,#f5a623,#ff6b35,#ffcd6b)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor:  'transparent',
          backgroundClip:       'text',
          marginBottom:         4,
          minHeight:            '2.2rem',
          transition:           'opacity .3s',
        }}>
          {titles[titleIdx]}
        </h2>

        <p style={{ fontSize: '0.86rem', color: 'var(--muted)', fontWeight: 700, marginBottom: 14 }}>
          You brewed{' '}
          <span style={{ color: 'var(--gold)', fontSize: '1rem' }}>{wordsCompleted}</span>
          {' '}of{' '}
          <span style={{ color: 'var(--cream)' }}>{level.words.length}</span>
          {' '}words in{' '}
          <span style={{ color: 'var(--gold)' }}>{level.name}</span>!
        </p>

        {badge && isPerfect && <BadgeAward badge={badge} />}

        {!isPerfect && (
          <div style={{
            background:   '#ffffff08',
            border:       '1px solid #ffffff10',
            borderRadius: 'var(--r-md)',
            padding:      '11px 14px',
            marginBottom: 14,
            fontSize:     '0.84rem',
            color:        'var(--muted)',
            fontWeight:   700,
          }}>
            🦉 Brew all {level.words.length} words to earn the{' '}
            <span style={{ color: 'var(--gold)' }}>{badge?.name}</span> badge!
          </div>
        )}

        <div className="divider" />
        <BrewedWordsRow level={level} wordsCompleted={wordsCompleted} />
        <div className="divider" />
        <BadgesStrip earnedBadgeIds={earnedBadgeIds} />

        <div className="ollie-box" style={{ marginBottom: 14 }}>
          <div className="ollie-avatar">🦉</div>
          <div className="ollie-text">
            {isPerfect && isLastLevel
              ? <span>You've mastered <strong>all of WordWoods!</strong> You're a true forest wizard! 👑</span>
              : isPerfect
              ? <span><strong>Perfect!</strong> The next clearing awaits — keep that magic going! 🌳</span>
              : <span>Try again to brew <strong>all the words</strong> and earn your badge! 🍄</span>
            }
          </div>
        </div>

        <div className="flex-col-center">
          {isPerfect && !isLastLevel && (
            <button className="btn btn-primary btn-block" onClick={onLevels} style={{ fontSize: '1.1rem' }}>
              🌳 Next Clearing!
            </button>
          )}
          {isPerfect && isLastLevel && (
            <button className="btn btn-primary btn-block" onClick={onLevels} style={{ fontSize: '1.1rem' }}>
              👑 You're a Legend!
            </button>
          )}
          <button className="btn btn-success btn-block" onClick={onPlayAgain}>
            🔄 Play Again
          </button>
          <button className="btn btn-ghost btn-block" onClick={onViewBadges}>
            🏅 View My Badges
            {earnedBadgeIds.length > 0 && (
              <span style={{
                background: 'var(--gold)', color: '#1a0800', borderRadius: '999px',
                padding: '1px 10px', fontSize: '0.76rem', fontWeight: 900, marginLeft: 6,
              }}>
                {earnedBadgeIds.length}
              </span>
            )}
          </button>
          <button className="btn btn-ghost btn-block" onClick={onLevels}>🗺️ Forest Map</button>
          <button className="btn btn-ghost" onClick={onHome} style={{ fontSize: '0.84rem' }}>
            🏠 Back to Home
          </button>
        </div>

      </div>
    </div>
  );
}
