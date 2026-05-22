import { useState } from "react";
import OpenAI from "openai";

console.log(import.meta.env.VITE_OPENAI_API_KEY);

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

export default function ChatTutor() {
  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi 👋 I'm your AI Tutor. Ask me anything about your lessons!",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!question.trim()) return;

    const userMessage = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",

        messages: [
          {
            role: "system",
            content:
              "You are a friendly AI tutor for neurodiverse students. Explain concepts simply and clearly.",
          },

          ...messages,

          userMessage,
        ],
      });

      const aiReply =
        response.choices[0].message.content;

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: aiReply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error connecting to AI. Please check your API billing/quota.",
        },
      ]);
    }

    setLoading(false);
    setQuestion("");
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "24px",
        padding: "20px",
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
        AI Chat Tutor 🤖
      </h2>

      <div
        style={{
          height: "300px",
          overflowY: "auto",
          background: "#fff5f8",
          padding: "15px",
          borderRadius: "15px",
        }}
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              marginBottom: "12px",
              textAlign:
                msg.role === "user"
                  ? "right"
                  : "left",
            }}
          >
            <div
              style={{
                display: "inline-block",
                padding: "10px 14px",
                borderRadius: "15px",
                background:
                  msg.role === "user"
                    ? "#ff4fa3"
                    : "#ffe3ee",
                color:
                  msg.role === "user"
                    ? "#fff"
                    : "#333",
                maxWidth: "80%",
              }}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <p style={{ color: "#888" }}>
            AI is typing...
          </p>
        )}
      </div>

      <div
        style={{
          display: "flex",
          marginTop: "15px",
          gap: "10px",
        }}
      >
        <input
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          placeholder="Ask your AI tutor..."
          style={{
            flex: 1,
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid #ddd",
          }}
        />

        <button
          onClick={askAI}
          style={{
            background: "#ff4fa3",
            color: "#fff",
            border: "none",
            padding: "12px 18px",
            borderRadius: "12px",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}