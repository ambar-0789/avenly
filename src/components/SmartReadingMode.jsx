import { useState } from "react";

export default function SmartReadingMode() {
  const [readingMode, setReadingMode] =
    useState(false);

  const text = `
  Photosynthesis is the process by which green plants
  use sunlight, water, and carbon dioxide to create food
  and release oxygen.
  `;

  const speakText = () => {
    const speech = new SpeechSynthesisUtterance(
      text
    );

    speech.rate = 0.9;
    speech.pitch = 1;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "25px",
        borderRadius: "24px",
        marginTop: "20px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2
          style={{
            color: "#ff4fa3",
          }}
        >
          Smart Reading Mode 📖
        </h2>

        <button
          onClick={() =>
            setReadingMode(!readingMode)
          }
          style={{
            background: readingMode
              ? "#22c55e"
              : "#ff4fa3",
            color: "#fff",
            border: "none",
            padding: "10px 18px",
            borderRadius: "12px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {readingMode
            ? "Reading Mode ON"
            : "Enable Reading Mode"}
        </button>
      </div>

      <div
        style={{
          background: "#fff5f8",
          padding: "20px",
          borderRadius: "18px",

          fontSize: readingMode
            ? "24px"
            : "18px",

          lineHeight: readingMode
            ? "2.2"
            : "1.6",

          letterSpacing: readingMode
            ? "1.5px"
            : "normal",

          fontFamily: readingMode
            ? "Verdana"
            : "Arial",

          color: "#333",

          transition: "0.4s",
        }}
      >
        <span
          style={{
            background: "#fff3a3",
            padding: "3px 6px",
            borderRadius: "6px",
            fontWeight: "bold",
          }}
        >
          Photosynthesis
        </span>{" "}
        is the process by which green plants
        use sunlight, water, and carbon
        dioxide to create food and release
        oxygen.
      </div>

      <button
        onClick={speakText}
        style={{
          marginTop: "20px",
          background: "#ff4fa3",
          color: "#fff",
          border: "none",
          padding: "12px 18px",
          borderRadius: "12px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        🔊 Read Aloud
      </button>
    </div>
  );
}