// ═══════════════════════════════════════════════════════════════
//  aiService.js — AI difficulty adjustment service
//
//  RIGHT NOW:  local stub logic (no API calls)
//  LATER:      swap the fetch URL in getAdjustment()
//              and everything else stays the same
//
//  HOW IT WORKS:
//  1. WordWoods.js calls getAdjustment(payload) after each word
//  2. payload contains student performance data
//  3. Returns aiSettings object that controls next word's difficulty
//  4. WordWoods.js stores aiSettings in state + passes to PotionMixing
// ═══════════════════════════════════════════════════════════════

// ── DIFFICULTY LEVELS ────────────────────────────────────────────
//
//  'easy'   → no decoys, auto hint shown, 2 choices max
//  'normal' → decoys shown, hint on request
//  'hard'   → more decoys, no auto hint
//
const DIFFICULTY = {
  EASY:   'easy',
  NORMAL: 'normal',
  HARD:   'hard',
};

// ── DEFAULT AI SETTINGS ──────────────────────────────────────────
// This is what PotionMixing receives on first load
// and after every word via getAdjustment()
export const DEFAULT_AI_SETTINGS = {
  difficulty:       DIFFICULTY.NORMAL,
  showDecoys:       true,
  maxDecoys:        3,
  autoHint:         false,
  twoChoiceMode:    false,
  encourageExtra:   false,
  message:          null,   // optional Ollie override message
};

// ── BUILD PAYLOAD ────────────────────────────────────────────────
// Called in WordWoods.js to format data before sending to AI.
// When you connect the real backend, this exact payload
// gets sent as the POST body — no changes needed.
export function buildPayload({
  studentId,
  word,
  phonemes,
  errorsOnWord,
  totalErrorsSession,
  timeTaken,
  wordsCompleted,
  currentLevel,
  phonemeErrors,      // array of which phonemes caused errors
  wordHistory,        // last 5 words [{word, errors, time}]
  sessionDuration,    // seconds since session started
}) {
  return {
    studentId,
    game:              'word-woods',
    currentLevel,
    word,
    phonemes,
    errorsOnWord,
    totalErrorsSession,
    timeTaken,
    wordsCompleted,
    phonemeErrors,
    recentHistory:     wordHistory.slice(-5),
    sessionDuration,
    timestamp:         Date.now(),
  };
}

// ── GET ADJUSTMENT ───────────────────────────────────────────────
//
//  THIS IS THE ONE FUNCTION YOU SWAP WHEN GOING LIVE.
//
//  STUB (now):
//    Runs local logic to simulate AI decisions.
//
//  REAL (later):
//    const res  = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/adjust`, {
//      method:  'POST',
//      headers: { 'Content-Type': 'application/json' },
//      body:    JSON.stringify(payload),
//    });
//    return res.json();
//
export async function getAdjustment(payload) {
  // Simulate a small network delay so the swap to real
  // API feels seamless — no UI changes needed
  await new Promise(r => setTimeout(r, 120));

  // Run local stub logic
  return stubDecision(payload);
}

// ── STUB DECISION LOGIC ──────────────────────────────────────────
//
//  Mimics what Claude will do on the backend.
//  Keeps the game adaptive even before the backend exists.
//
//  Rules (in priority order):
//  1. Fatigue check     → long session + errors = easy mode
//  2. Struggling hard   → 4+ errors on one word = two choice mode
//  3. Struggling some   → 2-3 errors = simplified (no decoys)
//  4. On a roll         → 3+ consecutive correct = harder mode
//  5. Default           → normal mode
//
function stubDecision(payload) {
  const {
    errorsOnWord,
    totalErrorsSession,
    wordsCompleted,
    sessionDuration,
    recentHistory = [],
  } = payload;

  // ── FATIGUE CHECK ──────────────────────────────────────────
  // Session > 10 mins AND errors increasing = tired student
  const isFatigued = sessionDuration > 600 && totalErrorsSession > 5;
  if (isFatigued) {
    return {
      ...DEFAULT_AI_SETTINGS,
      difficulty:     DIFFICULTY.EASY,
      showDecoys:     false,
      autoHint:       true,
      twoChoiceMode:  false,
      encourageExtra: true,
      message:        "You've been working SO hard! Let's make this easier 🌿",
    };
  }

  // ── STRUGGLING HARD ────────────────────────────────────────
  // 4+ errors on current word = drop to 2 choices
  if (errorsOnWord >= 4) {
    return {
      ...DEFAULT_AI_SETTINGS,
      difficulty:    DIFFICULTY.EASY,
      showDecoys:    false,
      maxDecoys:     0,
      autoHint:      true,
      twoChoiceMode: true,
      message:       "Let's try with just two choices — you've got this! 🦉",
    };
  }

  // ── STRUGGLING SOME ────────────────────────────────────────
  // 2-3 errors = remove decoys, keep playing normally
  if (errorsOnWord >= 2) {
    return {
      ...DEFAULT_AI_SETTINGS,
      difficulty:     DIFFICULTY.EASY,
      showDecoys:     false,
      maxDecoys:      0,
      autoHint:       false,
      encourageExtra: true,
      message:        null,
    };
  }

  // ── ON A ROLL ──────────────────────────────────────────────
  // Last 3 words all correct with 0 errors = slight challenge bump
  const last3 = recentHistory.slice(-3);
  const onARoll = last3.length === 3 && last3.every(w => w.errors === 0);
  if (onARoll) {
    return {
      ...DEFAULT_AI_SETTINGS,
      difficulty:  DIFFICULTY.HARD,
      showDecoys:  true,
      maxDecoys:   4,       // one extra decoy
      autoHint:    false,
      message:     "You're on fire! Let's add an extra challenge! 🔥",
    };
  }

  // ── DEFAULT ────────────────────────────────────────────────
  return { ...DEFAULT_AI_SETTINGS };
}

// ── SAVE SESSION (stub → real later) ────────────────────────────
//
//  Called in WordWoods.js at end of each level.
//  STUB: saves to localStorage
//  REAL: POST to /api/session
//
export async function saveSession(sessionData) {
  try {
    // STUB: localStorage
    const existing = JSON.parse(
      localStorage.getItem('ww_sessions') || '[]'
    );
    existing.push({ ...sessionData, savedAt: Date.now() });
    // Keep last 20 sessions only
    const trimmed = existing.slice(-20);
    localStorage.setItem('ww_sessions', JSON.stringify(trimmed));

    // REAL (swap later):
    // await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/session`, {
    //   method:  'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body:    JSON.stringify(sessionData),
    // });
  } catch (e) {
    console.warn('WordWoods: session save failed', e);
  }
}

// ── LOAD STUDENT HISTORY (stub → real later) ─────────────────────
//
//  Called in WordWoods.js on mount to pre-populate
//  the performance context before the first AI call.
//  STUB: reads from localStorage
//  REAL: GET /api/student/:id/history
//
export async function loadHistory(studentId) {
  try {
    // STUB: localStorage
    const sessions = JSON.parse(
      localStorage.getItem('ww_sessions') || '[]'
    );
    return sessions.filter(s => s.studentId === studentId);

    // REAL (swap later):
    // const res = await fetch(
    //   `${process.env.REACT_APP_BACKEND_URL}/api/student/${studentId}/history`
    // );
    // return res.json();
  } catch (e) {
    console.warn('WordWoods: history load failed', e);
    return [];
  }
}
