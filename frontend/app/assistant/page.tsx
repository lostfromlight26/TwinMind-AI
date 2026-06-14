"use client";
import Navbar from "@/components/Navbar";
import { useState } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AssistantPage() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);

  const handleAsk = async () => {
    if (!question.trim()) return;

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/agent-chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: userQuestion,
          }),
        }
      );

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `[${data.agent}] ${data.answer}`,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "❌ Error contacting AI Assistant.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <>
      <Navbar />
  
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 p-8">
      <h1 className="text-5xl font-bold text-center mb-8 text-white">
        TwinMind AI Assistant 🤖
      </h1>

      <div className="
bg-white/10
backdrop-blur-lg
border
border-cyan-400/20
rounded-2xl
shadow-lg
p-6
text-white
">

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything..."
          className="w-full border rounded-lg p-3 min-h-[120px]"
        />

        <button
          onClick={handleAsk}
          className="mt-4 bg-cyan-500
hover:bg-cyan-400
shadow-[0_0_15px_rgba(34,211,238,0.5)] text-white px-6 py-2 rounded-lg"
        >
          Ask Assistant
        </button>

        {loading && (
          <p className="mt-4 text-blue-600">
            ⚡ TwinMind is analyzing...
          </p>
        )}

        <div className="mt-6 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl ${
                msg.role === "user"
  ? "bg-cyan-600 text-white ml-10"
  : "bg-slate-800 text-blue-100 border border-cyan-400/20 mr-10"
              }`}
            >
              <p className="font-bold mb-2">
                {msg.role === "user"
                  ? "🧑 You"
                  : "🤖 Assistant"}
              </p>

              <p>{msg.content}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  </>
);
}