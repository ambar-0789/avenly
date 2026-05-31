// ═══════════════════════════════════════════════════════════════
//  LevelSelect.js — 3 space galaxy cards
//  locked / unlocked / completed states
//  progress bar + badges button
// ═══════════════════════════════════════════════════════════════

import React from 'react';
import { TopNav } from '../WordWoods';
import { BADGES } from '../data/levels';

// ── LEVEL CARD ─────────────────────────────────────────────────
function LevelCard({ level, badge, earned, onSelect }) {
  const isLocked    = !level.unlocked;
  const isCompleted = level.completed;

  return (
    <div
      onClick={() => !isLocked && onSelect(level)}
      style={{
        display:       'flex',
        alignItems:    'center',
        gap:           14,
        background:    isCompleted ? '#f5a62312' : '#ffffff0a',
        border:        `1.5px solid ${isCompleted ? 'var(--gold)' : isLocked ? '#ffffff10' : '#ffffff20'}`,
        borderRadius:  'var(--r-lg)',
        padding:       '16px 16px',
        cursor:        isLocked ? 'not-allowed' : 'pointer',
        opacity:       isLocked ? 0.55 : 1,
        transition:    'transform .2s, background .2s',
        position:      'relative',
        marginBottom:  2,
      }}
      onMouseEnter={e => { if (!isLocked) e.currentTarget.style.transform = 'translateX(6px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateX(0)'; }}
    >
      {/* ── ICON ── */}
      <div style={{
        width:          48,
        height:         48,
        borderRadius:   '12px',
        background:     'rgba(255,255,255,0.03)',
        display:        'flex',
        alignItems:     'center',
        justifyContent: 'center',
        fontSize:       '1.8rem',
        flexShrink:     0,
        border:         '1px solid rgba(255,255,255,0.08)',
        color:          isLocked ? 'var(--muted)' : 'var(--gold)',
      }}>
        {isLocked ? '—' : level.icon}
      </div>

      {/* ── INFO ── */}
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: 'var(--fh)',
          fontSize:   '1.05rem',
          color:      'var(--gold)',
          marginBottom: 2,
        }}>
          {level.name}
        </div>

        <div style={{
          fontSize:   '0.76rem',
          color:      'var(--muted)',
          fontWeight: 700,
          marginBottom: 2,
        }}>
          {level.desc}
        </div>

        <div style={{
          fontSize: '0.7rem',
          color:    'var(--muted)',
        }}>
          {level.words.length} words · {level.wordLen} letters each
        </div>

        {/* Badge preview */}
        {badge && (
          <div style={{
            display:    'flex',
            alignItems: 'center',
            gap:        5,
            marginTop:  5,
          }}>
            <span style={{
              fontSize: '1rem',
              opacity:  earned ? 1 : 0.3,
              filter:   earned ? 'none' : 'grayscale(1)',
            }}>
              {badge.emoji}
            </span>
            <span style={{
              fontSize:   '0.68rem',
              fontWeight: 800,
              color:      earned ? 'var(--gold)' : 'var(--muted)',
            }}>
              {earned ? badge.name : 'Badge locked'}
            </span>
          </div>
        )}
      </div>

      {/* ── STATUS ICON ── */}
      <div style={{ fontSize: '1.4rem', flexShrink: 0, color: isCompleted ? 'var(--gold)' : 'var(--muted)' }}>
        {isCompleted ? '✓' : isLocked ? '·' : '→'}
      </div>
    </div>
  );
}

// ── LEVEL SELECT SCREEN ────────────────────────────────────────
export default function LevelSelect({
  levels,
  earnedBadgeIds,
  onSelect,
  onHome,
  onShowInstructions,
  onViewBadges,
}) {
  const completedCount = levels.filter(l => l.completed).length;
  const pct = Math.round((completedCount / levels.length) * 100);

  // Motivational message based on progress
  const msg = completedCount === 0
    ? "SELECT SECTOR TO INITIATE SEQUENCE"
    : completedCount === 1
    ? "SECTOR 1 CLEARED. PROCEEDING..."
    : completedCount === 2
    ? "SECTOR 2 CLEARED. FINAL JUMP READY."
    : "ALL SECTORS POWERED. MISSION COMPLETE.";

  return (
    <div style={{ width: '100%', maxWidth: 520, zIndex: 1 }}>

      {/* ── TOP NAV ── */}
      <TopNav
        onHome={onHome}
        onInstructions={onShowInstructions}
        centerLabel=" Star Map"
      />

      <div className="screen-card">

        <p className="section-title">SECTOR SELECT</p>

        {/* ── MOTIVATIONAL MESSAGE ── */}
        <div style={{
          textAlign:    'center',
          fontSize:     '0.75rem',
          color:        'var(--gold)',
          fontWeight:   600,
          background:   'rgba(0,229,255,0.05)',
          borderRadius: 'var(--r-md)',
          padding:      '12px',
          marginBottom: 20,
          border:       '1px solid rgba(0,229,255,0.15)',
          letterSpacing: '1px'
        }}>
          {msg}
        </div>

        {/* ── OVERALL PROGRESS ── */}
        <div className="progress-wrap">
          <div className="progress-row">
            <span>Galaxies Explored</span>
            <span>{completedCount} / {levels.length}</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="spacer-sm" />

        {/* ── LEVEL CARDS ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
          {levels.map(level => {
            const badge  = BADGES.find(b => b.levelId === level.id);
            const earned = badge
              ? earnedBadgeIds.includes(badge.id)
              : false;
            return (
              <LevelCard
                key={level.id}
                level={level}
                badge={badge}
                earned={earned}
                onSelect={onSelect}
              />
            );
          })}
        </div>

        <div className="divider" />

        {/* ── BADGES BUTTON ── */}
        <button
          className="btn btn-ghost btn-block"
          onClick={onViewBadges}
        >
          BADGE REGISTRY
          {earnedBadgeIds.length > 0 && (
            <span style={{
              background:   'var(--gold)',
              color:        '#05050A',
              borderRadius: '999px',
              padding:      '2px 10px',
              fontSize:     '0.75rem',
              fontWeight:   700,
              marginLeft:   8,
            }}>
              {earnedBadgeIds.length}
            </span>
          )}
        </button>

        {/* ── LEGEND ── */}
        <div style={{
          display:        'flex',
          justifyContent: 'center',
          gap:            24,
          marginTop:      24,
          fontSize:       '0.7rem',
          color:          'var(--muted)',
          fontWeight:     600,
          letterSpacing:  '1px',
          textTransform:  'uppercase'
        }}>
          <span><span style={{color: 'var(--vowel)'}}>■</span> Vowels</span>
          <span><span style={{color: 'var(--consonant)'}}>■</span> Consonants</span>
        </div>

      </div>
    </div>
  );
}
