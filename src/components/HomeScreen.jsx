// src/components/HomeScreen.jsx
import React from "react";

function HomeScreen({ startQuiz, goLearn }) {
  return (
    <main className="content-card">
      <h1>Welcome to Mathematics Quiz </h1>
      <br></br>
      <p>Learn in a fun and simple way.</p>

      <div className="button-row">
        <button type="button" className="primary-btn" onClick={startQuiz}>
          Start Quiz
        </button>

        <button type="button" className="secondary-btn" onClick={goLearn}>
          Learn More
        </button>
      </div>
    </main>
  );
}

export default HomeScreen;