import { useEffect, useState } from 'react';
import quizData from './data/quizData';
import HomeScreen from './components/HomeScreen';
import LevelScreen from './components/LevelScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';

function App() {
  const questions = quizData;
  const TIME_PER_QUESTION = 15;

  const [screen, setScreen] = useState('home');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState('');
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [activeLevel, setActiveLevel] = useState(1);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);

  const currentQuestion = questions[currentIndex];
  const currentLevel = currentQuestion?.level ?? activeLevel;
  const isLastQuestion = currentIndex === questions.length - 1;

  const levelQuestionCount = questions.filter(
    (q) => q.level === currentLevel
  ).length;

  const levelQuestionNumber = questions
    .slice(0, currentIndex + 1)
    .filter((q) => q.level === currentLevel).length;

  const progressPercent =
    questions.length > 0
      ? Math.round(((currentIndex + 1) / questions.length) * 100)
      : 0;

  useEffect(() => {
    if (screen !== 'quiz') return;
    if (answered) return;
    if (timeLeft > 0) return;

    nextQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, screen, answered]);

  useEffect(() => {
    if (screen !== 'quiz') return;
    if (answered) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [screen, currentIndex, answered]);

  const startQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption('');
    setScore(0);
    setAnswered(false);
    setActiveLevel(1);
    setTimeLeft(TIME_PER_QUESTION);
    setScreen('level');
  };

  const startLevel = () => {
    setTimeLeft(TIME_PER_QUESTION);
    setScreen('quiz');
  };

  const answerQuestion = () => {
    if (!selectedOption || answered) return;

    if (selectedOption === currentQuestion.answer) {
      setScore((prev) => prev + 1);
    }

    setAnswered(true);
  };

  const nextQuestion = () => {
    if (isLastQuestion) {
      setScreen('result');
      return;
    }

    const nextIndex = currentIndex + 1;
    const nextLevel = questions[nextIndex].level;

    setCurrentIndex(nextIndex);
    setSelectedOption('');
    setAnswered(false);
    setTimeLeft(TIME_PER_QUESTION);

    if (nextLevel !== currentQuestion.level) {
      setActiveLevel(nextLevel);
      setScreen('level');
    } else {
      setScreen('quiz');
    }
  };

  const previousQuestion = () => {
    if (currentIndex === 0) return;

    const prevIndex = currentIndex - 1;
    const prevLevel = questions[prevIndex].level;

    setCurrentIndex(prevIndex);
    setSelectedOption('');
    setAnswered(false);
    setActiveLevel(prevLevel);
    setTimeLeft(TIME_PER_QUESTION);
    setScreen('quiz');
  };

  const goHome = () => {
    setScreen('home');
    setCurrentIndex(0);
    setSelectedOption('');
    setScore(0);
    setAnswered(false);
    setActiveLevel(1);
    setTimeLeft(TIME_PER_QUESTION);
  };

  const goLearn = () => {
    setScreen('learn');
  };

  return (
    <div className="app-shell">
      <div className="glow glow-1" />
      <div className="glow glow-2" />

      {screen === 'home' && (
        <HomeScreen startQuiz={startQuiz} goLearn={goLearn} />
      )}

      {screen === 'learn' && (
        <main className="content-card">
          <div className="badge">About Quiz</div>

          <h2>What is this app?</h2>

          <p className="subtitle">
            This quiz app is made for students to learn in a fun, simple, and
            colorful way. It includes 3 levels, 15 questions, score tracking,
            and a soft pink theme.
          </p>

          <div className="info-grid">
            <div className="info-box">
              <h3>3 Levels</h3>
              <p>Questions are grouped into three level screens.</p>
            </div>

            <div className="info-box">
              <h3>15 Questions</h3>
              <p>Five questions in each level for smooth learning.</p>
            </div>

            <div className="info-box">
              <h3>Timer</h3>
              <p>Each question has a countdown timer.</p>
            </div>
          </div>

          <div className="button-row">
            <button type="button" className="primary-btn" onClick={startQuiz}>
              Start Quiz
            </button>

            <button type="button" className="secondary-btn" onClick={goHome}>
              Back Home
            </button>
          </div>
        </main>
      )}

      {screen === 'level' && (
        <LevelScreen
          activeLevel={activeLevel}
          startLevel={startLevel}
          goHome={goHome}
        />
      )}

      {screen === 'quiz' && (
        <QuizScreen
          currentQuestion={currentQuestion}
          currentLevel={currentLevel}
          levelQuestionNumber={levelQuestionNumber}
          levelQuestionCount={levelQuestionCount}
          score={score}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          answered={answered}
          currentIndex={currentIndex}
          previousQuestion={previousQuestion}
          answerQuestion={answerQuestion}
          nextQuestion={nextQuestion}
          goHome={goHome}
          isLastQuestion={isLastQuestion}
          progressPercent={progressPercent}
          timeLeft={timeLeft}
          timePerQuestion={TIME_PER_QUESTION}
        />
      )}

      {screen === 'result' && (
        <ResultScreen
          score={score}
          totalQuestions={questions.length}
          startQuiz={startQuiz}
          goHome={goHome}
        />
      )}
    </div>
  );
}

export default App;