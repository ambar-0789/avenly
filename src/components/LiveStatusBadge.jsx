export default function LiveStatusBadge({
  attention = 82,
  emotion = "happy",
  distracted = false,
  speaking = false,
}) {

  const getAttentionStatus = () => {

    if (attention >= 75)
      return {
        text: "Focused",
        color: "#22c55e",
      };

    if (attention >= 45)
      return {
        text: "Thinking",
        color: "#f59e0b",
      };

    return {
      text: "Distracted",
      color: "#ef4444",
    };
  };

  const attentionStatus =
    getAttentionStatus();

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        marginTop: "20px",
      }}
    >

      {/* ATTENTION */}

      <Badge
        text={attentionStatus.text}
        color={attentionStatus.color}
      />

      {/* EMOTION */}

      <Badge
        text={emotion}
        color="#ff4fa3"
      />

      {/* DISTRACTION */}

      <Badge
        text={
          distracted
            ? "Distracted"
            : "Active"
        }

        color={
          distracted
            ? "#ef4444"
            : "#22c55e"
        }
      />

      {/* VOICE */}

      <Badge
        text={
          speaking
            ? "Voice Active"
            : "Silent"
        }

        color={
          speaking
            ? "#7c3aed"
            : "#94a3b8"
        }
      />
    </div>
  );
}

function Badge({ text, color }) {

  return (
    <div
      style={{
        background: `${color}20`,
        color,
        padding: "10px 18px",
        borderRadius: "999px",
        fontWeight: "600",
        fontSize: "14px",
        border: `2px solid ${color}`,
      }}
    >
      {text}
    </div>
  );
}