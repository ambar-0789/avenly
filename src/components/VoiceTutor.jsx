import { useState } from "react";

export default function VoiceTutor() {

  const [listening, setListening] =
    useState(false);

  const [studentText, setStudentText] =
    useState("");

  const [aiResponse, setAiResponse] =
    useState(
      "Hello! I'm your AI Voice Tutor."
    );

  const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  const recognition =
    new SpeechRecognition();

  recognition.continuous = false;
  recognition.lang = "en-US";

  const startListening = () => {

    setListening(true);

    recognition.start();

    recognition.onresult = (event) => {

      const transcript =
        event.results[0][0].transcript;

      setStudentText(transcript);

      generateResponse(transcript);
    };

    recognition.onend = () => {
      setListening(false);
    };
  };

  const speakText = (text) => {

    const speech =
      new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    window.speechSynthesis.speak(speech);
  };

  const generateResponse = (input) => {

    let response =
      "I will help you learn better.";

    const text = input.toLowerCase();

    if (
      text.includes("explain again")
    ) {

      response =
        "Sure. Let me explain it in a simpler way.";

    } else if (
      text.includes("easy example")
    ) {

      response =
        "Here is an easier example for better understanding.";

    } else if (
      text.includes("quiz me")
    ) {

      response =
        "Great! Here is your first quiz question.";

    } else if (
      text.includes("i am tired")
    ) {

      response =
        "You should take a short learning break.";

    } else if (
      text.includes("hello")
    ) {

      response =
        "Hello student! Ready to learn today?";
    }

    setAiResponse(response);

    speakText(response);
  };

  return (
    <div
      style={{
        background: "white",
        borderRadius: "24px",
        padding: "24px",
        marginTop: "25px",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.08)",
      }}
    >

      <h2
        style={{
          color: "#7c3aed",
          marginBottom: "15px",
        }}
      >
        AI Voice Tutor 🎤
      </h2>

      <div
        style={{
          background: "#fdf2f8",
          padding: "18px",
          borderRadius: "18px",
          marginBottom: "15px",
        }}
      >

        <p
          style={{
            color: "#444",
            lineHeight: "1.8",
          }}
        >
          {aiResponse}
        </p>
      </div>

      <div
        style={{
          background: "#faf5ff",
          padding: "15px",
          borderRadius: "18px",
          marginBottom: "20px",
        }}
      >

        <p
          style={{
            color: "#666",
          }}
        >
          Student Said:
        </p>

        <h3
          style={{
            color: "#ff4fa3",
            marginTop: "8px",
          }}
        >
          {studentText || "Waiting for voice input..."}
        </h3>
      </div>

      <button
        onClick={startListening}
        style={{
          background: listening
            ? "#ef4444"
            : "#ff4fa3",

          color: "white",
          border: "none",
          padding: "14px 22px",
          borderRadius: "16px",
          cursor: "pointer",
          fontWeight: "600",
          fontSize: "15px",
        }}
      >
        {listening
          ? "Listening..."
          : "Start Talking"}
      </button>
    </div>
  );
}