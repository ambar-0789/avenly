import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "Mon", attention: 72 },
  { day: "Tue", attention: 81 },
  { day: "Wed", attention: 67 },
  { day: "Thu", attention: 90 },
  { day: "Fri", attention: 76 },
  { day: "Sat", attention: 84 },
];

export default function ParentAnalytics() {

  return (
    <div
      style={{
        marginTop: "30px",
      }}
    >
      {/* ANALYTICS CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
        }}
      >

        {/* ATTENTION CARD */}

        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "24px",
            boxShadow:
              "0 8px 30px rgba(0,0,0,0.08)",
          }}
        >
          <h3
            style={{
              color: "#ff4fa3",
              marginBottom: "10px",
              fontSize: "18px",
            }}
          >
            Average Attention
          </h3>

          <h1
            style={{
              color: "#7c3aed",
              fontSize: "42px",
            }}
          >
            82%
          </h1>

          <p
            style={{
              color: "#666",
            }}
          >
            Excellent engagement level
          </p>
        </div>

        {/* EMOTION CARD */}

        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "24px",
            boxShadow:
              "0 8px 30px rgba(0,0,0,0.08)",
          }}
        >
          <h3
            style={{
              color: "#ff4fa3",
              marginBottom: "10px",
              fontSize: "18px",
            }}
          >
            Emotional Wellness
          </h3>

          <h1
            style={{
              color: "#7c3aed",
              fontSize: "34px",
            }}
          >
            Happy
          </h1>

          <p
            style={{
              color: "#666",
            }}
          >
            Positive learning emotions detected
          </p>
        </div>

        {/* AI RECOMMENDATION */}

        <div
          style={{
            background: "white",
            borderRadius: "24px",
            padding: "24px",
            boxShadow:
              "0 8px 30px rgba(0,0,0,0.08)",
          }}
        >
          <h3
            style={{
              color: "#ff4fa3",
              marginBottom: "10px",
              fontSize: "18px",
            }}
          >
            AI Recommendation
          </h3>

          <p
            style={{
              color: "#555",
              lineHeight: "1.7",
            }}
          >
            Student performs best during
            evening learning sessions with
            shorter study intervals.
          </p>
        </div>

      </div>

      {/* CHART */}

      <div
        style={{
          background: "white",
          borderRadius: "24px",
          padding: "24px",
          marginTop: "30px",
          boxShadow:
            "0 8px 30px rgba(0,0,0,0.08)",
        }}
      >

        <h2
          style={{
            color: "#7c3aed",
            marginBottom: "20px",
          }}
        >
          Weekly Attention Trend
        </h2>

        <div style={{ width: "100%", height: 300 }}>

          <ResponsiveContainer>

            <LineChart data={data}>

              <XAxis dataKey="day" />

              <YAxis />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="attention"
                stroke="#ff4fa3"
                strokeWidth={4}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>
      </div>
    </div>
  );
}