import { useEffect, useState } from "react";

export default function AdaptiveDifficulty({
  quizScore,
}) {
  const [level, setLevel] = useState("Beginner");

  const [message, setMessage] = useState(
    "Easy explanations enabled."
  );

  useEffect(() => {
    if (quizScore >= 80) {
      setLevel("Advanced");

      setMessage(
        "Excellent performance! Harder challenges unlocked 🚀"
      );
    }

    else if (quizScore >= 50) {
      setLevel("Intermediate");

      setMessage(
        "Good progress! Balanced learning mode enabled 📘"
      );
    }

    else {
      setLevel("Beginner");

      setMessage(
        "Simplified explanations and extra support enabled 💡"
      );
    }
  }, [quizScore]);

  const getColor = () => {
    if (level === "Advanced") return "#7c3aed";

    if (level === "Intermediate")
      return "#ff9f43";

    return "#22c55e";
  };

  return (
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "20px",
        marginTop: "20px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
      }}
    >
      <h2
        style={{
          color: "#ff4fa3",
          marginBottom: "15px",
        }}
      >
        Adaptive Difficulty Engine 📈
      </h2>

      <div
        style={{
          display: "inline-block",
          background: getColor(),
          color: "#fff",
          padding: "10px 18px",
          borderRadius: "14px",
          fontWeight: "bold",
          fontSize: "18px",
        }}
      >
        {level} Mode
      </div>

      <p
        style={{
          marginTop: "18px",
          color: "#555",
          fontSize: "16px",
          lineHeight: "1.6",
        }}
      >
        {message}
      </p>

      <div
        style={{
          marginTop: "20px",
        }}
      >
        <div
          style={{
            height: "12px",
            width: "100%",
            background: "#eee",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${quizScore}%`,
              height: "100%",
              background: getColor(),
              transition: "0.5s",
            }}
          ></div>
        </div>

        <p
          style={{
            marginTop: "10px",
            color: "#666",
          }}
        >
          Current Quiz Score: {quizScore}%
        </p>
      </div>
    </div>
  );
}