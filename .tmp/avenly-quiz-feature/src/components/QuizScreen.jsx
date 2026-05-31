import React from 'react';

function QuizScreen({
  currentQuestion,
  currentLevel,
  levelQuestionNumber,
  levelQuestionCount,
  score,
  selectedOption,
  setSelectedOption,
  answered,
  currentIndex,
  previousQuestion,
  answerQuestion,
  nextQuestion,
  goHome,
  isLastQuestion,
  progressPercent,
  timeLeft,
  timePerQuestion,
}) {
  if (!currentQuestion) {
    return (
      <main className="quiz-card">
        <div className="badge">Quiz</div>
        <h2>No question available</h2>
        <button type="button" className="primary-btn" onClick={goHome}>
          Back Home
        </button>
      </main>
    );
  }

  const timerPercent = Math.max((timeLeft / timePerQuestion) * 100, 0);

  return (
    <main className="quiz-card">
      <div className="badge">Level {currentLevel}</div>

      <div className="quiz-top">
        <div>
          <h2>
            Question {levelQuestionNumber} of {levelQuestionCount}
          </h2>
          <p className="subtitle">Keep going, you are doing great.</p>
        </div>

        <div className="score-pill">Score: {score}</div>
      </div>

      <div className="progress-wrap">
        <div
          className="progress-bar"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
      <p className="progress-text">{progressPercent}% completed</p>

      <div className="timer-box">
        <div className="timer-label">Time Left</div>
        <div className={`timer-circle ${timeLeft <= 5 ? 'danger' : ''}`}>
          {timeLeft}s
        </div>
        <div className="timer-track">
          <div
            className={`timer-fill ${timeLeft <= 5 ? 'danger' : ''}`}
            style={{ width: `${timerPercent}%` }}
          />
        </div>
      </div>

      <h3>{currentQuestion.question}</h3>

      <div className="options-grid">
        {currentQuestion.options.map((option) => {
          const isCorrect = option === currentQuestion.answer;
          const isSelected = option === selectedOption;
          const optionClass = [
            'option-btn',
            isSelected ? 'selected' : '',
            answered && isCorrect ? 'correct' : '',
            answered && isSelected && !isCorrect ? 'wrong' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <button
              key={option}
              type="button"
              className={optionClass}
              onClick={() => setSelectedOption(option)}
              disabled={answered}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="button-row">
        <button
          type="button"
          className="secondary-btn"
          onClick={previousQuestion}
          disabled={currentIndex === 0}
        >
          Previous
        </button>

        {!answered ? (
          <button
            type="button"
            className="primary-btn"
            onClick={answerQuestion}
            disabled={!selectedOption}
          >
            Submit Answer
          </button>
        ) : (
          <button
            type="button"
            className="primary-btn"
            onClick={nextQuestion}
          >
            {isLastQuestion ? 'Finish Quiz' : 'Next Question'}
          </button>
        )}

        <button type="button" className="secondary-btn" onClick={goHome}>
          Home
        </button>
      </div>
    </main>
  );
}

export default QuizScreen;