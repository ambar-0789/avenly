// ═══════════════════════════════════════════════════════════════
//  PotionMixing.js — Core gameplay screen
//
//  FLOW:
//  1. Player clicks a glowbottle (selects it)
//  2. Clicks "Pour into Lantern" button
//  3. If correct → letter added, lantern fills up
//  4. If wrong   → error message, try again
//  5. All letters correct → success → onSuccess()
//
//  ADAPTIVE DIFFICULTY (from aiSettings):
//  errorsOnWord 0   → normal  (correct + up to maxDecoys wrong bottles)
//  errorsOnWord 2   → no decoys shown          (aiSettings.showDecoys=false)
//  errorsOnWord 4   → hint auto-shown          (aiSettings.autoHint=true)
//  errorsOnWord 5   → only 2 choices shown     (aiSettings.twoChoiceMode=true)
//  All thresholds controlled by aiSettings from WordWoods.js
// ═══════════════════════════════════════════════════════════════

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TopNav }                             from '../WordWoods';
import { isVowel, shuffle, getRandom,
         ERROR_MESSAGES, SUCCESS_MESSAGES,
         INTRO_MESSAGES }                     from '../data/levels';

// ═══════════════════════════════════════════════════════════════
//  GLOWBOTTLE BUTTON
//  Simple coloured circle — vowel=warm, consonant=cool
// ═══════════════════════════════════════════════════════════════
function SpaceCrystal({ phoneme, isUsed, onClick }) {
  const vowel    = isVowel(phoneme);

  return (
    <button
      className={`glowbottle ${vowel ? 'vowel' : 'consonant'} ${isUsed ? 'used' : ''}`}
      onClick={() => !isUsed && onClick(phoneme)}
    >
      {phoneme}
      <span className="bottle-sub">
        {vowel ? 'VOW' : 'CON'}
      </span>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════
//  FIREFLY BURST
//  Small particles that fly out of lantern on word success
// ═══════════════════════════════════════════════════════════════
function EnergyBurst() {
  const particles = [
    { tx: 'translate(-50px, -60px)' },
    { tx: 'translate(50px,  -60px)' },
    { tx: 'translate(-70px, -20px)' },
    { tx: 'translate(70px,  -20px)' },
    { tx: 'translate(-40px,  50px)' },
    { tx: 'translate(40px,   50px)' },
    { tx: 'translate(-20px, -80px)' },
    { tx: 'translate(20px,  -80px)' },
  ];

  return (
    <>
      <style>{`
        @keyframes ffBurst {
          0%   { transform: translate(0,0) scale(1); opacity: 1; }
          100% { transform: var(--tx) scale(0);      opacity: 0; }
        }
      `}</style>
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position:    'absolute',
            top:         '50%',
            left:        '50%',
            width:       8,
            height:      8,
            borderRadius:'50%',
            background:  i % 2 === 0 ? 'var(--gold)' : 'var(--cream)',
            boxShadow:   `0 0 6px ${i % 2 === 0 ? 'var(--gold)' : 'var(--cream)'}`,
            '--tx':      p.tx,
            animation:   `ffBurst 0.7s ease-out ${i * 0.06}s forwards`,
            pointerEvents: 'none',
            zIndex:      10,
          }}
        />
      ))}
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
//  MAIN POTION MIXING SCREEN
// ═══════════════════════════════════════════════════════════════
export default function PotionMixing({
  level,
  wordIndex,
  wordsCompleted,
  aiSettings,
  aiMessage,
  onSuccess,
  onError,
  onHome,
  onShowInstructions,
}) {
  const word     = level.words[wordIndex];
  const phonemes = word.phonemes;

  // ── BUILD BOTTLE LIST ──────────────────────────────────────
  const [bottles] = useState(() => {
    if (aiSettings.twoChoiceMode) {
      const decoy = (word.decoys || [])[0] || 'x';
      return shuffle([
        ...phonemes.map((p, i) => ({ id: i,     letter: p,    isDecoy: false })),
        { id: 'decoy-0', letter: decoy, isDecoy: true },
      ]);
    }

    if (!aiSettings.showDecoys) {
      return shuffle(
        phonemes.map((p, i) => ({ id: i, letter: p, isDecoy: false }))
      );
    }

    const decoys = (word.decoys || [])
      .slice(0, aiSettings.maxDecoys)
      .map((d, i) => ({ id: `decoy-${i}`, letter: d, isDecoy: true }));

    return shuffle([
      ...phonemes.map((p, i) => ({ id: i, letter: p, isDecoy: false })),
      ...decoys,
    ]);
  });

  // ── STATE ──────────────────────────────────────────────────
  const [poured,        setPoured]        = useState([]);
  const [usedIds,       setUsedIds]       = useState(new Set());
  const [lanternState,  setLanternState]  = useState('idle');
  const [feedback,      setFeedback]      = useState(null);
  const [showHint,      setShowHint]      = useState(true); // Always show hint in ADHD friendly UX
  const [showBurst,     setShowBurst]     = useState(false);
  const [sound,         setSound]         = useState(null);
  const [toastKey,      setToastKey]      = useState(0);
  const [ollieMsg,      setOllieMsg]      = useState(() => {
    const fn = INTRO_MESSAGES[wordIndex % INTRO_MESSAGES.length];
    return fn(word.word, word.hint);
  });

  // ── RESET LANTERN STATE ────────────────────────────────────
  useEffect(() => {
    if (lanternState === 'error') {
      const t = setTimeout(() => setLanternState('idle'), 600);
      return () => clearTimeout(t);
    }
  }, [lanternState]);

  // ── AI MESSAGE → Ollie says it ────────────────────────────
  useEffect(() => {
    if (aiMessage) setOllieMsg(aiMessage);
  }, [aiMessage]);

  // ── LIQUID FILL ────────────────────────────────────────────
  const fillPct = Math.round((poured.length / phonemes.length) * 100);

  // ── HANDLE BOTTLE CLICK (One-click place) ───────────────────
  const handleBottleClick = useCallback((phoneme) => {
    setSound(phoneme);
    setToastKey(k => k + 1);

    const expected = phonemes[poured.length];

    if (phoneme === expected) {
      const next = [...poured, phoneme];

      const bottle = bottles.find(
        b => b.letter === phoneme && !usedIds.has(b.id)
      );
      if (bottle) {
        setUsedIds(prev => new Set([...prev, bottle.id]));
      }

      setPoured(next);
      setFeedback(null);
      setOllieMsg(
        next.length === phonemes.length
          ? getRandom(SUCCESS_MESSAGES)
          : `NODE ENERGIZED. AWAITING COMPONENT ${next.length + 1} OF ${phonemes.length}.`
      );

      if (next.length === phonemes.length) {
        setLanternState('success');
        setShowBurst(true);
        const msg = getRandom(SUCCESS_MESSAGES);
        setFeedback({ type: 'success', msg });
        setTimeout(() => onSuccess(msg), 1000);
      }

    } else {
      setLanternState('error');
      const msg = getRandom(ERROR_MESSAGES);
      setFeedback({ type: 'error', msg });
      setOllieMsg(msg);
      onError(phoneme);
    }
  }, [poured, phonemes, bottles, usedIds, onSuccess, onError]);

  // ── RENDER ─────────────────────────────────────────────────
  return (
    <div style={{ width: '100%', maxWidth: 520, zIndex: 1 }}>

      {/* ── TOP NAV ── */}
      <TopNav
        onHome={onHome}
        onInstructions={onShowInstructions}
        centerLabel={`${level.icon} Word ${wordIndex + 1}/${level.words.length}`}
      />

      <div className="screen-card" style={{ padding: '22px 18px' }}>

        {/* ── DIFFICULTY BANNER ── */}
        {!aiSettings.showDecoys && (
          <div style={{
            background:   'rgba(0,229,255,0.05)',
            border:       '1px solid rgba(0,229,255,0.2)',
            borderRadius: 'var(--r-md)',
            padding:      '10px 14px',
            marginBottom: 16,
            textAlign:    'center',
            fontSize:     '0.75rem',
            color:        'var(--gold)',
            fontWeight:   600,
            letterSpacing: '1px'
          }}>
            SYSTEM OVERRIDE: TARGET ASSIST ENGAGED
          </div>
        )}

        {/* ── WORD PROGRESS BAR ── */}
        <div className="progress-wrap" style={{ margin: '0 0 12px' }}>
          <div className="progress-row">
            <span>SECTOR {wordIndex + 1}/{level.words.length}</span>
            <span>{poured.length}/{phonemes.length} NODES</span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${Math.round((wordsCompleted / level.words.length) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* ── TARGET BLANKS ── */}
        <div className="target-area">
          {/* HUGE CLEAR HINT */}
          <div style={{ fontSize: '1.2rem', color: 'var(--amber)', fontWeight: 'bold', marginBottom: '12px' }}>
             {word.hint}
          </div>
          <div className="target-label">TARGET SEQUENCE</div>
          <div className="target-blanks">
            {phonemes.map((_, i) => (
              <div
                key={i}
                className={`blank ${i < poured.length ? 'filled' : ''}`}
                style={{
                  animation: i < poured.length
                    ? 'pop .25s cubic-bezier(.34,1.56,.64,1) both'
                    : undefined,
                }}
              >
                {i < poured.length ? poured[i] : ''}
              </div>
            ))}
          </div>
        </div>

        {/* ── FIREFLY LANTERN ── */}
        <div className="lantern-section">
          <div className="lantern-wrap">

            <div
              className={`lantern-body ${lanternState}`}
              style={{ '--fill-pct': `${fillPct}%` }}
            >
              <div className="lantern-liquid" />

              <div className="lantern-letters">
                {poured.map((l, i) => (
                  <span key={i} className="lantern-letter">{l}</span>
                ))}
                {poured.length === 0 && (
                  <span style={{ color: '#ffffff22', fontSize: '1rem' }}>
                    …
                  </span>
                )}
              </div>

              {showBurst && <EnergyBurst />}
            </div>

          </div>

          {/* Lantern status */}
          <div className="lantern-hint">
            {lanternState === 'success' ? 'ENGINE FULLY POWERED'
            : lanternState === 'error'  ? 'SYSTEM ERROR: INVALID CRYSTAL'
            : poured.length === 0       ? 'ENGAGE CRYSTAL TO INITIATE'
            : `AWAITING CRYSTAL ${poured.length + 1} OF ${phonemes.length}`}
          </div>
        </div>

        {/* ── OLLIE MESSAGE ── */}
        <div className="hud-box">
          <div className="hud-title">SYSTEM NOTIFICATION</div>
          <div className="hud-text">{ollieMsg}</div>
        </div>

        {/* ── FEEDBACK ── */}
        {feedback && (
          <div className={`feedback-msg ${feedback.type}`}>
            {feedback.msg}
          </div>
        )}

        {/* ── GLOWBOTTLES SHELF ── */}
        <div className="shelf-wrap">
          <div className="shelf-label">
            CRYSTAL FIELD — SELECT NODE
          </div>
          <div className="potions-grid">
            {bottles.map(b => (
              <SpaceCrystal
                key={b.id}
                phoneme={b.letter}
                isUsed={usedIds.has(b.id)}
                onClick={handleBottleClick}
              />
            ))}
          </div>
        </div>

        {/* ── BOTTOM ACTIONS ── */}
        <div style={{
          display:        'flex',
          justifyContent: 'space-between',
          alignItems:     'center',
          marginTop:      10,
          gap:            8,
        }}>
          <button
            className="btn btn-ghost"
            onClick={() => {
              setPoured([]);
              setUsedIds(new Set());
              setFeedback(null);
              setLanternState('idle');
              setShowBurst(false);
            }}
            style={{ fontSize: '0.8rem', padding: '8px 14px' }}
          >
            RESET SEQUENCE
          </button>
        </div>

      </div>

      {/* ── SOUND TOAST ── */}
      {sound && (
        <div className="sound-toast" key={toastKey}>
          NODE SIGNATURE: /{sound}/
        </div>
      )}

    </div>
  );
}
