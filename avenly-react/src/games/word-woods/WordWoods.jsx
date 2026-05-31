// ═══════════════════════════════════════════════════════════════
//  WordWoods.js — Main app controller
//
//  RESPONSIBILITIES:
//  - Screen navigation state machine
//  - Student profile (localStorage)
//  - Performance tracking per word
//  - Calls aiService after each word
//  - Passes aiSettings down to components
//  - Global TopNav + InstructionsModal
//
//  SCREEN FLOW:
//  home → levelSelect → mixing → progress → mixing (next word)
//                                         → reward (level done)
// ═══════════════════════════════════════════════════════════════

import React, { useState, useEffect, useRef } from 'react';
import './styles/WordWoods.css';

import { LEVELS, BADGES } from './data/levels';
import {
  DEFAULT_AI_SETTINGS,
  buildPayload,
  getAdjustment,
  saveSession,
  loadHistory,
} from './services/aiService';

import HomeScreen from './components/HomeScreen';
import LevelSelect from './components/LevelSelect';
import PotionMixing from './components/PotionMixing';
import ProgressScreen from './components/ProgressScreen';
import RewardScreen from './components/RewardScreen';

// ── SCREEN KEYS ──────────────────────────────────────────────────
export const SCREENS = {
  HOME: 'home',
  LEVELS: 'levels',
  MIXING: 'mixing',
  PROGRESS: 'progress',
  REWARD: 'reward',
  BADGES: 'badges',
};

// ── STUDENT ID ───────────────────────────────────────────────────
// Generated once, stored in localStorage.
// Becomes the MongoDB document _id when backend is added.
function getOrCreateStudentId() {
  let id = localStorage.getItem('ww_student_id');
  if (!id) {
    id = 'ww_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
    localStorage.setItem('ww_student_id', id);
  }
  return id;
}

// ═══════════════════════════════════════════════════════════════
//  TOP NAV
//  Exported so all screen components can import and use it
// ═══════════════════════════════════════════════════════════════
export function TopNav({ onHome, onInstructions, centerLabel }) {
  return (
    <div className="top-nav">
      <button className="nav-btn" onClick={onHome}>
        🏠 Home
      </button>
      <span className="nav-center">
        {centerLabel || '🌳 WordWoods'}
      </span>
      {onInstructions && (
        <button className="nav-btn" onClick={onInstructions}>
          📖 Help
        </button>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  INSTRUCTIONS MODAL
//  Exported so HomeScreen can also trigger it
// ═══════════════════════════════════════════════════════════════
export function InstructionsModal({ onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-title">📖 How to Play</div>
        <div className="modal-body">
          <ul style={{ paddingLeft: 16 }}>
            <li>🌳 <b>Pick a forest clearing</b> to start your spell.</li>
            <li>🍄 <b>Click glowbottles</b> in the right order to spell a word.</li>
            <li>🔴 <b>Warm bottles</b> = vowel sounds (a, e, i, o, u).</li>
            <li>🔵 <b>Cool bottles</b> = consonant sounds.</li>
            <li>🏮 Click <b>Pour into Lantern</b> to add your chosen sound.</li>
            <li>✨ Spell the full word to light up the lantern!</li>
            <li>💡 Stuck? Ollie will give you a <b>hint</b> at the bottom.</li>
            <li>🏅 Complete a level to earn a <b>forest badge!</b></li>
          </ul>
        </div>
        <div className="spacer-md" />
        <div className="text-center">
          <button className="btn btn-primary" onClick={onClose}>
            Let's go! 🌿
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  BADGES SCREEN
//  Shown when player taps "My Badges"
// ═══════════════════════════════════════════════════════════════
function BadgesScreen({ earnedBadgeIds, onHome, onLevels }) {
  return (
    <div style={{ width: '100%', maxWidth: 520, zIndex: 1 }}>
      <TopNav
        onHome={onHome}
        onInstructions={null}
        centerLabel="🏅 My Badges"
      />
      <div className="screen-card">
        <p className="section-title">🏅 Badge Collection</p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
          margin: '8px 0 20px',
        }}>
          {BADGES.map(badge => {
            const earned = earnedBadgeIds.includes(badge.id);
            return (
              <div
                key={badge.id}
                style={{
                  background: '#ffffff0a',
                  border: `1.5px solid ${earned ? '#f5a623' : '#ffffff14'}`,
                  borderRadius: 'var(--r-lg)',
                  padding: '14px 8px',
                  textAlign: 'center',
                  opacity: earned ? 1 : 0.4,
                  filter: earned ? 'none' : 'grayscale(1)',
                  transition: 'transform .2s',
                }}
              >
                <span style={{ fontSize: '2.2rem', display: 'block', marginBottom: 4 }}>
                  {earned ? badge.emoji : '🔒'}
                </span>
                <div style={{
                  fontFamily: 'var(--fh)',
                  fontSize: '0.8rem',
                  color: 'var(--gold)',
                }}>
                  {badge.name}
                </div>
                <div style={{
                  fontSize: '0.68rem',
                  color: 'var(--muted)',
                  marginTop: 2,
                }}>
                  {badge.desc}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button className="btn btn-ghost" onClick={onLevels}>
            🗺️ Back to Levels
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════════════
export default function WordWoods() {

  // ── STUDENT ──────────────────────────────────────────────────
  const studentId = useRef(getOrCreateStudentId());

  // ── NAVIGATION ───────────────────────────────────────────────
  const [screen, setScreen] = useState(SCREENS.HOME);

  // ── LEVEL STATE ───────────────────────────────────────────────
  const [levels, setLevels] = useState(LEVELS);
  const [selectedLevel, setSelectedLevel] = useState(null);
  const [wordIndex, setWordIndex] = useState(0);

  // ── PERFORMANCE TRACKING ──────────────────────────────────────
  // These are read by aiService.buildPayload() after each word
  const [wordsCompleted, setWordsCompleted] = useState(0);
  const [errorsOnWord, setErrorsOnWord] = useState(0);
  const [totalErrorsSession, setTotalErrorsSession] = useState(0);
  const [phonemeErrors, setPhonemeErrors] = useState([]);
  const [wordHistory, setWordHistory] = useState([]);
  const [sessionStart] = useState(Date.now());
  const wordStart = useRef(Date.now());

  // ── AI SETTINGS ───────────────────────────────────────────────
  // Controls difficulty of next word — set by getAdjustment()
  const [aiSettings, setAiSettings] = useState(DEFAULT_AI_SETTINGS);
  const [aiMessage, setAiMessage] = useState(null);

  // ── BADGES ────────────────────────────────────────────────────
  const [earnedBadgeIds, setEarnedBadgeIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ww_badges') || '[]');
    } catch { return []; }
  });

  // ── LAST SUCCESS MESSAGE ──────────────────────────────────────
  const [lastMessage, setLastMessage] = useState('');

  // ── INSTRUCTIONS ─────────────────────────────────────────────
  const [showInstructions, setShowInstructions] = useState(false);

  // ── PERSIST BADGES ────────────────────────────────────────────
  useEffect(() => {
    localStorage.setItem('ww_badges', JSON.stringify(earnedBadgeIds));
  }, [earnedBadgeIds]);

  // ── NAVIGATION HELPERS ────────────────────────────────────────
  const goTo = (s) => setScreen(s);
  const goHome = () => goTo(SCREENS.HOME);
  const goLevels = () => goTo(SCREENS.LEVELS);
  const goBadges = () => goTo(SCREENS.BADGES);

  // ── LEVEL SELECT ──────────────────────────────────────────────
  const handleLevelSelect = (level) => {
    setSelectedLevel(level);
    setWordIndex(0);
    setWordsCompleted(0);
    setErrorsOnWord(0);
    setTotalErrorsSession(0);
    setPhonemeErrors([]);
    setWordHistory([]);
    setAiSettings(DEFAULT_AI_SETTINGS);
    setAiMessage(null);
    wordStart.current = Date.now();
    goTo(SCREENS.MIXING);
  };

  // ── WORD ERROR ────────────────────────────────────────────────
  // Called by PotionMixing on each wrong bottle click
  const handleError = (wrongPhoneme) => {
    setErrorsOnWord(e => e + 1);
    setTotalErrorsSession(e => e + 1);
    if (wrongPhoneme) {
      setPhonemeErrors(prev => [...prev, wrongPhoneme]);
    }
  };

  // ── WORD SUCCESS ──────────────────────────────────────────────
  // Called by PotionMixing when full word is spelled correctly
  const handleWordSuccess = async (successMessage) => {
    setLastMessage(successMessage);

    const timeTaken = Math.round((Date.now() - wordStart.current) / 1000);

    // Add to word history
    const wordResult = {
      word: selectedLevel.words[wordIndex].word,
      errors: errorsOnWord,
      time: timeTaken,
    };
    const newHistory = [...wordHistory, wordResult];
    setWordHistory(newHistory);

    const completed = wordsCompleted + 1;
    setWordsCompleted(completed);

    const isLevelDone = completed >= selectedLevel.words.length;

    // ── CALL AI SERVICE ────────────────────────────────────────
    // Build payload with all performance data
    const payload = buildPayload({
      studentId: studentId.current,
      word: selectedLevel.words[wordIndex].word,
      phonemes: selectedLevel.words[wordIndex].phonemes,
      errorsOnWord,
      totalErrorsSession,
      timeTaken,
      wordsCompleted: completed,
      currentLevel: selectedLevel.id,
      phonemeErrors,
      wordHistory: newHistory,
      sessionDuration: Math.round((Date.now() - sessionStart) / 1000),
    });

    try {
      const adjustment = await getAdjustment(payload);
      setAiSettings(adjustment);
      setAiMessage(adjustment.message || null);
    } catch (e) {
      console.warn('WordWoods: AI adjustment failed, using defaults', e);
      setAiSettings(DEFAULT_AI_SETTINGS);
    }

    // Reset per-word trackers
    setErrorsOnWord(0);
    setPhonemeErrors([]);
    wordStart.current = Date.now();

    // ── LEVEL COMPLETE ─────────────────────────────────────────
    if (isLevelDone) {
      // Unlock next level
      setLevels(prev => prev.map(l => {
        if (l.id === selectedLevel.id) return { ...l, completed: true };
        if (l.id === selectedLevel.id + 1) return { ...l, unlocked: true };
        return l;
      }));

      // Award badge
      const badge = BADGES.find(b => b.levelId === selectedLevel.id);
      if (badge && !earnedBadgeIds.includes(badge.id)) {
        setEarnedBadgeIds(prev => [...prev, badge.id]);
      }

      // Save session to localStorage (→ MongoDB later)
      await saveSession({
        studentId: studentId.current,
        game: 'word-woods',
        levelId: selectedLevel.id,
        wordsCompleted: completed,
        totalErrors: totalErrorsSession,
        duration: Math.round((Date.now() - sessionStart) / 1000),
        wordHistory: newHistory,
      });

      setTimeout(() => goTo(SCREENS.REWARD), 800);
    } else {
      setTimeout(() => goTo(SCREENS.PROGRESS), 800);
    }
  };

  // ── CONTINUE FROM PROGRESS ────────────────────────────────────
  const handleContinue = () => {
    setWordIndex(i => i + 1);
    goTo(SCREENS.MIXING);
  };

  // ── PLAY AGAIN ────────────────────────────────────────────────
  const handlePlayAgain = () => {
    setWordIndex(0);
    setWordsCompleted(0);
    setErrorsOnWord(0);
    setTotalErrorsSession(0);
    setPhonemeErrors([]);
    setWordHistory([]);
    setAiSettings(DEFAULT_AI_SETTINGS);
    setAiMessage(null);
    wordStart.current = Date.now();
    goTo(SCREENS.MIXING);
  };

  // ── RENDER ────────────────────────────────────────────────────
  return (
    <div className="ww-root">

      {screen === SCREENS.HOME && (
        <HomeScreen
          onStart={goLevels}
          onShowInstructions={() => setShowInstructions(true)}
          earnedBadgeIds={earnedBadgeIds}
          onViewBadges={goBadges}
        />
      )}

      {screen === SCREENS.LEVELS && (
        <LevelSelect
          levels={levels}
          earnedBadgeIds={earnedBadgeIds}
          onSelect={handleLevelSelect}
          onHome={goHome}
          onShowInstructions={() => setShowInstructions(true)}
          onViewBadges={goBadges}
        />
      )}

      {screen === SCREENS.MIXING && selectedLevel && (
        <PotionMixing
          // key forces full remount on each new word
          key={`${selectedLevel.id}-${wordIndex}`}
          level={selectedLevel}
          wordIndex={wordIndex}
          wordsCompleted={wordsCompleted}
          aiSettings={aiSettings}
          aiMessage={aiMessage}
          onSuccess={handleWordSuccess}
          onError={handleError}
          onHome={goHome}
          onShowInstructions={() => setShowInstructions(true)}
        />
      )}

      {screen === SCREENS.PROGRESS && selectedLevel && (
        <ProgressScreen
          level={selectedLevel}
          wordIndex={wordIndex}
          wordsCompleted={wordsCompleted}
          lastMessage={lastMessage}
          onContinue={handleContinue}
          onHome={goHome}
          onLevels={goLevels}
          onShowInstructions={() => setShowInstructions(true)}
        />
      )}

      {screen === SCREENS.REWARD && selectedLevel && (
        <RewardScreen
          level={selectedLevel}
          wordsCompleted={wordsCompleted}
          earnedBadgeIds={earnedBadgeIds}
          onPlayAgain={handlePlayAgain}
          onLevels={goLevels}
          onHome={goHome}
          onViewBadges={goBadges}
        />
      )}

      {screen === SCREENS.BADGES && (
        <BadgesScreen
          earnedBadgeIds={earnedBadgeIds}
          onHome={goHome}
          onLevels={goLevels}
        />
      )}

      {showInstructions && (
        <InstructionsModal onClose={() => setShowInstructions(false)} />
      )}

    </div>
  );
}
