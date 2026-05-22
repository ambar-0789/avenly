// src/components/LevelScreen.jsx
import React from "react";

function LevelScreen({ activeLevel, startLevel, goHome }) {
  return (
    <main className="content-card">
      <h2>Level {activeLevel}</h2>
      <p>Get ready for the next set of questions.</p>

      <div className="button-row">
        <button type="button" className="primary-btn" onClick={startLevel}>
          Start Level
        </button>

        <button type="button" className="secondary-btn" onClick={goHome}>
          Back Home
        </button>
      </div>
    </main>
  );
}

export default LevelScreen;