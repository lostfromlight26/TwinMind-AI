"use client";
import Navbar from "@/components/Navbar";
import { useState } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function PdfChatPage() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [question, setQuestion] = useState("");
  const [uploadStatus, setUploadStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);

  const handleUpload = async () => {
    if (!pdfFile) {
      alert("Please select a PDF first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", pdfFile);

    try {
      setUploadStatus("Uploading PDF...");

      const response = await fetch(
        "http://127.0.0.1:8000/upload-pdf",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      setUploadStatus(
        `✅ PDF Uploaded Successfully | ${data.chunks_created} chunks created`
      );
    } catch (error) {
      console.error(error);
      setUploadStatus("❌ Upload Failed");
    }
  };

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
        "http://127.0.0.1:8000/ask-pdf",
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
          content: data.answer,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "❌ Error getting response from AI.",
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
        PDF RAG Chat 📄🤖
      </h1>

      {/* Upload Section */}
      <div className="
bg-white/10
backdrop-blur-xl
border border-cyan-400/20
rounded-3xl
shadow-[0_0_25px_rgba(59,130,246,0.2)]
p-6
mb-8
text-white
">
        <h2 className="text-2xl font-bold mb-4 text-black">
          Upload PDF
        </h2>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setPdfFile(e.target.files?.[0] || null)
          }
        />

        <button
          onClick={handleUpload}
          className="ml-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          Upload
        </button>

        {uploadStatus && (
          <p className="mt-4 font-medium">
            {uploadStatus}
          </p>
        )}
      </div>

      {/* Chat Section */}
      <div className="
bg-white/10
backdrop-blur-xl
border border-cyan-400/20
rounded-3xl
shadow-[0_0_25px_rgba(59,130,246,0.2)]
p-6
text-white
">
        <h2 className="text-2xl font-bold mb-4 text-black">
          Ask Questions
        </h2>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything from your PDF..."
          className="w-full border rounded-lg p-3 min-h-[120px]"
        />

        <button
          onClick={handleAsk}
          className="mt-4 bg-green-500
hover:bg-green-400
shadow-[0_0_15px_rgba(34,211,238,0.5)] text-white px-6 py-2 rounded-lg hover:bg-green-700"
        >
          Ask AI
        </button>

        {loading && (
          <div className="mt-6">
            <p className="text-blue-600 font-semibold">
              🤖 Gemini is thinking...
            </p>
          </div>
        )}

        {/* Chat History */}
        <div className="mt-6 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl shadow-sm ${
                msg.role === "user"
                  ? "bg-blue-100 ml-10"
                  : "bg-slate-800 border border-cyan-400/20 text-blue-100 mr-10"
              }`}
            >
              <p className="font-bold mb-2">
                {msg.role === "user" ? "🧑 You" : "🤖 AI"}
              </p>

              <p className="whitespace-pre-wrap">
                {msg.content}
              </p>
            </div>
          ))}
        </div>
      </div>
        </div>
  </>
);
}