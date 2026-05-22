// ═══════════════════════════════════════════════════════════════
//  levels.js — WordWoods game data
//
//  HOW TO EXPAND:
//  - Add words to any level's words array
//  - Add a new level object to LEVELS
//  - Each phoneme = one glowbottle shown to the player
//  - decoys = wrong letters added in normal mode only
//  - Unlock logic is handled in WordWoods.js
// ═══════════════════════════════════════════════════════════════

// ── VOWEL CHECK ─────────────────────────────────────────────────
export const VOWELS = new Set(['a','e','i','o','u']);
export const isVowel = (p) => VOWELS.has(p.toLowerCase()[0]);

// ── SHUFFLE ──────────────────────────────────────────────────────
export const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

// ── RANDOM PICK ──────────────────────────────────────────────────
export const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ── BADGES ───────────────────────────────────────────────────────
export const BADGES = [
  {
    id:      'badge_1',
    emoji:   '🌱',
    name:    'First Flicker',
    desc:    'Lit up Level 1!',
    levelId: 1,
  },
  {
    id:      'badge_2',
    emoji:   '🍄',
    name:    'Forest Glow',
    desc:    'Mastered Level 2!',
    levelId: 2,
  },
  {
    id:      'badge_3',
    emoji:   '✨',
    name:    'Bright Blaze',
    desc:    'Conquered Level 3!',
    levelId: 3,
  },
];

// ── LEVELS ───────────────────────────────────────────────────────
//
//  Level 1 → 3-letter CVC words  → 3 glowbottles per word
//  Level 2 → 4-letter words      → 4 glowbottles per word
//  Level 3 → 5-letter words      → 5 glowbottles per word
//
export const LEVELS = [

  // ── LEVEL 1 ── 3-letter words ──────────────────────────────
  {
    id:        1,
    name:      'First Flicker',
    icon:      '🌱',
    desc:      '3-letter woodland words',
    wordLen:   3,
    unlocked:  true,
    completed: false,
    badgeId:   'badge_1',
    words: [
      {
        word:     'bug',
        phonemes: ['b','u','g'],
        decoys:   ['t','a','p'],
        hint:     'A tiny crawling creature in the forest! 🐛',
      },
      {
        word:     'log',
        phonemes: ['l','o','g'],
        decoys:   ['b','a','t'],
        hint:     'Ollie sits on this in the woods! 🪵',
      },
      {
        word:     'fox',
        phonemes: ['f','o','x'],
        decoys:   ['b','a','t'],
        hint:     'A clever orange animal with a bushy tail! 🦊',
      },
      {
        word:     'dew',
        phonemes: ['d','e','w'],
        decoys:   ['b','o','t'],
        hint:     'Tiny drops of water on morning leaves! 💧',
      },
    ],
  },

  // ── LEVEL 2 ── 4-letter words ──────────────────────────────
  {
    id:        2,
    name:      'Forest Glow',
    icon:      '🍄',
    desc:      '4-letter forest spells',
    wordLen:   4,
    unlocked:  false,
    completed: false,
    badgeId:   'badge_2',
    words: [
      {
        word:     'fern',
        phonemes: ['f','e','r','n'],
        decoys:   ['b','o','t'],
        hint:     'A leafy green plant that loves shade! 🌿',
      },
      {
        word:     'bark',
        phonemes: ['b','a','r','k'],
        decoys:   ['s','o','t'],
        hint:     'The rough skin of a tree! 🌳',
      },
      {
        word:     'glow',
        phonemes: ['g','l','o','w'],
        decoys:   ['b','a','t'],
        hint:     'What fireflies do in the dark! ✨',
      },
      {
        word:     'mist',
        phonemes: ['m','i','s','t'],
        decoys:   ['b','o','n'],
        hint:     'A soft cloud that floats through the forest! 🌫️',
      },
    ],
  },

  // ── LEVEL 3 ── 5-letter words ──────────────────────────────
  {
    id:        3,
    name:      'Bright Blaze',
    icon:      '✨',
    desc:      '5-letter ancient spells',
    wordLen:   5,
    unlocked:  false,
    completed: false,
    badgeId:   'badge_3',
    words: [
      {
        word:     'bloom',
        phonemes: ['b','l','o','o','m'],
        decoys:   ['s','a','t'],
        hint:     'When a flower opens up! 🌸',
      },
      {
        word:     'thorn',
        phonemes: ['t','h','o','r','n'],
        decoys:   ['b','a','s'],
        hint:     'A sharp spike on a rose! 🌹',
      },
      {
        word:     'grove',
        phonemes: ['g','r','o','v','e'],
        decoys:   ['b','a','t'],
        hint:     "A small group of trees — Ollie's home! 🌳",
      },
      {
        word:     'acorn',
        phonemes: ['a','c','o','r','n'],
        decoys:   ['b','s','t'],
        hint:     'A tiny nut that grows into a mighty oak! 🌰',
      },
    ],
  },

];

// ── OLLIE ERROR MESSAGES ─────────────────────────────────────────
// Shown when player picks the wrong glowbottle
export const ERROR_MESSAGES = [
  "Hoot! That wasn't it — but don't give up! 🦉",
  "Oops! Even fireflies flicker sometimes! Try again! ✨",
  "Not quite! The forest believes in you! 🌿",
  "Whoops! Shake it off and try another! 🍄",
  "That potion fizzled! Give it another go, wizard! 🔮",
  "Almost! You're SO close — one more try! 🌟",
  "The mushrooms say try again! You've got this! 🍄",
];

// ── OLLIE SUCCESS MESSAGES ───────────────────────────────────────
// Shown when a word is completed correctly
export const SUCCESS_MESSAGES = [
  "Bravo! The fireflies are dancing for you! ✨",
  "Magical! Ollie is doing a happy hoot! 🦉",
  "You're a true forest wizard! 🌟",
  "BOOM! Word brewed! The forest cheers! 🌳",
  "Spectacular! Even the mushrooms are clapping! 🍄",
  "Yes yes YES! Pure woodland magic! 🔮",
  "Incredible spell, little wizard! Keep going! ⭐",
];

// ── OLLIE INTRO MESSAGES ─────────────────────────────────────────
// Shown at the start of each word — indexed by wordIndex % length
export const INTRO_MESSAGES = [
  (word, hint) =>
    `Hoot hoot! 🦉 Time to brew a new word! Clue: "${hint}"`,
  (word, hint) =>
    `Ready, forest wizard? ✨ Here's your hint: "${hint}"`,
  (word, hint) =>
    `Ollie's watching! 🦉 Your clue: "${hint}" — you've got this!`,
  (word, hint) =>
    `Another spell to brew! 🍄 Think about: "${hint}"`,
];
