// ═══════════════════════════════════════════════════════════════
//  WordWoodsRoutes.jsx — Entry point for the Word Woods game
//  Mirrors the pattern used by StarQuestRoutes.tsx
//
//  Word Woods uses its own internal screen state machine
//  (home → levelSelect → mixing → progress → reward),
//  so a single top-level route is all we need.
// ═══════════════════════════════════════════════════════════════

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import WordWoods from './WordWoods';

export function WordWoodsRoutes() {
  return (
    <Routes>
      <Route index element={<WordWoods />} />
    </Routes>
  );
}
