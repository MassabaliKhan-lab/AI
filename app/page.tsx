"use client";

import { useState, useRef, useEffect } from "react";
import { FiSend } from "react-icons/fi";
import { FaUser } from "react-icons/fa";

export default function Home() {
  const [messages, setMessages] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages([...messages, "You: " + userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI typing delay (1.5 seconds)
    setTimeout(async () => {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, "AI: " + data.reply]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl p-4 flex flex-col h-[80vh]">
        <h1 className="text-2xl font-bold text-center mb-4 text-red-700">
          AI Companion 💬
        </h1>

        <div className="flex-1 flex flex-col overflow-y-auto p-2 mb-3 space-y-2">
          {messages.length === 0 && (
            <p className="text-gray-400 text-center mt-4">
              Start chatting...
            </p>
          )}

          {messages.map((msg, i) => {
            const isAI = msg.startsWith("AI: ");
            const text = isAI ? msg.replace("AI: ", "") : msg.replace("You: ", "");

            return (
              <div
                key={i}
                className={`flex items-end max-w-[80%] ${
                  isAI ? "self-start" : "self-end"
                }`}
              >
                {isAI && (
                  <img
                    src="/ai-girl.png" // placeholder image if you want
                    alt="AI"
                    className="w-8 h-8 rounded-full mr-2"
                  />
                )}
                <div
                  className={`p-3 rounded-xl text-sm ${
                    isAI ? "bg-gray-700 text-white" : "bg-red-700 text-white"
                  }`}
                >
                  {text}
                </div>
                {!isAI && <FaUser className="text-red-600 ml-2" />}
              </div>
            );
          })}

  {/* Typing animation */}
{isTyping && (
  <div className="flex items-end max-w-[80%] self-start">
    <img
      src="/ai-girl.png" // your animated/static avatar
      alt="AI"
      className="w-8 h-8 rounded-full mr-2"
    />
    <div className="p-3 rounded-xl text-sm bg-gray-700 text-white flex gap-1">
      <span className="animate-bounce">.</span>
      <span className="animate-bounce animation-delay-150">.</span>
      <span className="animate-bounce animation-delay-300">.</span>
    </div>
  </div>
)}

          

          <div ref={bottomRef} />
        </div>

        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 border border-gray-600 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-700 bg-gray-700 text-white placeholder-gray-400"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-xl flex items-center justify-center"
          >
            <FiSend size={18} />
          </button>
        </div>
      </div>
    </main>
  );
}
