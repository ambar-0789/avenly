import React from 'react';

function ResultScreen({ score, totalQuestions, startQuiz, goHome }) {
  const percentage = Math.round((score / totalQuestions) * 100);

  let badge = 'Good Try 🌷';
  let message = 'Keep practicing — you are getting there!';
  let stars = '⭐';
  const showConfetti = percentage >= 80;

  if (percentage >= 80) {
    badge = 'Quiz Master 🌟';
    message = 'Amazing work! You nailed the quiz.';
    stars = '⭐⭐⭐';
  } else if (percentage >= 50) {
    badge = 'Smart Learner ✨';
    message = 'Nice job! You are doing really well.';
    stars = '⭐⭐';
  }

  return (
    <main className="result-card">
      {showConfetti && (
        <div className="confetti-layer">
          <span className="confetti c1" />
          <span className="confetti c2" />
          <span className="confetti c3" />
          <span className="confetti c4" />
          <span className="confetti c5" />
          <span className="confetti c6" />
          <span className="confetti c7" />
          <span className="confetti c8" />
          <span className="confetti c9" />
          <span className="confetti c10" />
          <span className="confetti c11" />
          <span className="confetti c12" />
        </div>
      )}

      <div className="badge">Quiz Complete</div>

      <div className="stars-display">{stars}</div>

      <h2>Your Score</h2>

      <div className="final-score">
        {score}/{totalQuestions}
      </div>

      <h3>{badge}</h3>

      <p className="subtitle">{message}</p>

      <div className="score-pill" style={{ margin: '16px auto 0' }}>
        {percentage}% Correct
      </div>

      <div className="button-row">
        <button type="button" className="primary-btn" onClick={startQuiz}>
          Play Again
        </button>

        <button type="button" className="secondary-btn" onClick={goHome}>
          Home
        </button>
      </div>
    </main>
  );
}

export default ResultScreen;