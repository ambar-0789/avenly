import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

export default function AttentionScore({
  score,
}) {

  const getStatus = () => {

    if (score >= 80)
      return "Highly Focused";

    if (score >= 60)
      return "Focused";

    if (score >= 40)
      return "Distracted";

    return "Low Engagement";
  };

  return (
    <div
      style={{
        background: "white",
        borderRadius: "24px",
        padding: "28px",
        marginTop: "25px",
        boxShadow:
          "0 8px 30px rgba(0,0,0,0.08)",
        width: "320px",
      }}
    >
      <h2
        style={{
          color: "#ff4fa3",
          marginBottom: "20px",
          fontSize: "22px",
          fontWeight: "700",
        }}
      >
        Attention Score
      </h2>

      <div
        style={{
          width: "180px",
          height: "180px",
          margin: "0 auto",
        }}
      >
        <CircularProgressbar
          value={score}
          text={`${score}%`}
          styles={buildStyles({
            pathColor: "#ff4fa3",
            textColor: "#7c3aed",
            trailColor: "#f3e8ff",
            textSize: "16px",
          })}
        />
      </div>

      <div
        style={{
          marginTop: "22px",
          textAlign: "center",
        }}
      >
        <h3
          style={{
            color: "#7c3aed",
            fontSize: "22px",
            fontWeight: "700",
          }}
        >
          {getStatus()}
        </h3>

        <p
          style={{
            color: "#666",
            marginTop: "8px",
            fontSize: "14px",
          }}
        >
          AI-generated attention analysis
        </p>
      </div>
    </div>
  );
}