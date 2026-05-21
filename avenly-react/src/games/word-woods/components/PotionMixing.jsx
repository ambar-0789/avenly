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
function Glowbottle({ phoneme, isUsed, isSelected, onClick }) {
  const vowel    = isVowel(phoneme);
  const base     = vowel ? 'var(--vowel)'     : 'var(--consonant)';
  const glow     = vowel ? '#ff6b3566'        : '#4ecdc466';
  const selGlow  = vowel ? '#ff6b35'          : '#4ecdc4';
  const lightTop = vowel ? '#ffad8a'          : '#a8f0ec';

  return (
    <button
      className={`glowbottle ${vowel ? 'vowel' : 'consonant'} ${isUsed ? 'used' : ''} ${isSelected ? 'selected' : ''}`}
      onClick={() => !isUsed && onClick(phoneme)}
      style={{
        background: `radial-gradient(circle at 35% 35%, ${lightTop}, ${base})`,
        borderColor: isSelected ? selGlow : 'transparent',
        boxShadow: isSelected
          ? `0 0 0 3px ${selGlow}, 0 8px 24px ${glow}`
          : `0 6px 16px ${glow}`,
      }}
    >
      {phoneme}
      <span className="bottle-sub">
        {vowel ? 'vowel' : 'cons.'}
      </span>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════════
//  FIREFLY BURST
//  Small particles that fly out of lantern on word success
// ═══════════════════════════════════════════════════════════════
function FireflyBurst() {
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
            background:  i % 2 === 0 ? 'var(--gold)' : 'var(--vowel)',
            boxShadow:   `0 0 6px ${i % 2 === 0 ? 'var(--gold)' : 'var(--vowel)'}`,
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
  const [selected,      setSelected]      = useState(null);
  const [poured,        setPoured]        = useState([]);
  const [usedIds,       setUsedIds]       = useState(new Set());
  const [lanternState,  setLanternState]  = useState('idle');
  const [feedback,      setFeedback]      = useState(null);
  const [showHint,      setShowHint]      = useState(aiSettings.autoHint);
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

  // ── HANDLE BOTTLE CLICK ────────────────────────────────────
  const handleBottleClick = (phoneme) => {
    if (selected === phoneme) {
      setSelected(null);
    } else {
      setSelected(phoneme);
      setSound(phoneme);
      setToastKey(k => k + 1);
    }
  };

  // ── HANDLE POUR ────────────────────────────────────────────
  const handlePour = useCallback(() => {
    if (!selected) return;

    const expected = phonemes[poured.length];

    if (selected === expected) {
      const next = [...poured, selected];

      const bottle = bottles.find(
        b => b.letter === selected && !usedIds.has(b.id)
      );
      if (bottle) {
        setUsedIds(prev => new Set([...prev, bottle.id]));
      }

      setPoured(next);
      setSelected(null);
      setFeedback(null);
      setOllieMsg(
        next.length === phonemes.length
          ? getRandom(SUCCESS_MESSAGES)
          : `Great! Now add sound ${next.length + 1} of ${phonemes.length}! ✨`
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
      setSelected(null);
      onError(selected);
    }
  }, [selected, poured, phonemes, bottles, usedIds, onSuccess, onError]);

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
            background:   '#f5a62312',
            border:       '1.5px solid #f5a62328',
            borderRadius: 'var(--r-md)',
            padding:      '8px 12px',
            marginBottom: 12,
            textAlign:    'center',
            fontSize:     '0.82rem',
            color:        'var(--gold)',
            fontWeight:   700,
          }}>
            💡 Helper mode on — only the right bottles shown!
          </div>
        )}

        {/* ── WORD PROGRESS BAR ── */}
        <div className="progress-wrap" style={{ margin: '0 0 12px' }}>
          <div className="progress-row">
            <span>Word {wordIndex + 1} of {level.words.length}</span>
            <span>{poured.length}/{phonemes.length} sounds</span>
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
          <div className="target-label">Brew this word</div>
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

              {showBurst && <FireflyBurst />}
            </div>

          </div>

          {/* Lantern status */}
          <div className="lantern-hint">
            {lanternState === 'success' ? '✨ Word lit up!'
            : lanternState === 'error'  ? '💥 Wrong bottle!'
            : selected                  ? `Pour /${selected}/ into the lantern!`
            : poured.length === 0       ? 'Pick a glowbottle to start!'
            : `Add sound ${poured.length + 1} of ${phonemes.length}`}
          </div>

          {/* Pour button */}
          <button
            className="pour-btn"
            onClick={handlePour}
            disabled={!selected || lanternState === 'success'}
          >
            🏮 Pour into Lantern
            {selected && (
              <span style={{
                background:   '#ffffff22',
                borderRadius: '999px',
                padding:      '2px 10px',
                fontSize:     '0.85rem',
              }}>
                /{selected}/
              </span>
            )}
          </button>
        </div>

        {/* ── OLLIE MESSAGE ── */}
        <div className="ollie-box">
          <div className="ollie-avatar">🦉</div>
          <div className="ollie-text">{ollieMsg}</div>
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
            🌿 Glowbottle Shelf — click to pick, then pour!
          </div>
          <div className="potions-grid">
            {bottles.map(b => (
              <Glowbottle
                key={b.id}
                phoneme={b.letter}
                isUsed={usedIds.has(b.id)}
                isSelected={selected === b.letter && !usedIds.has(b.id)}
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
              setSelected(null);
              setFeedback(null);
              setLanternState('idle');
              setShowBurst(false);
            }}
            style={{ fontSize: '0.8rem', padding: '8px 14px' }}
          >
            🔄 Reset
          </button>

          <button
            className="btn btn-ghost"
            onClick={() => setShowHint(h => !h)}
            style={{
              fontSize:    '0.8rem',
              padding:     '8px 14px',
              borderColor: showHint ? 'var(--gold)' : undefined,
              color:       showHint ? 'var(--gold)' : undefined,
            }}
          >
            💡 {showHint ? 'Hide Hint' : 'Hint'}
          </button>
        </div>

        {/* ── HINT BOX ── */}
        {showHint && (
          <div className="hint-box">
            🦉 Ollie says: {word.hint}
          </div>
        )}

      </div>

      {/* ── SOUND TOAST ── */}
      {sound && (
        <div className="sound-toast" key={toastKey}>
          🦉 Ollie says: /{sound}/
        </div>
      )}

    </div>
  );
}
