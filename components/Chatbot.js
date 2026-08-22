"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const QUICK_PROMPTS = [
  "What are the MBBS admission eligibility criteria?",
  "Tell me about B.E. Computer Science & Engineering",
  "How are hostel facilities and dining organized?",
  "What is the fee structure for Law and MBA?",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Welcome to Khaja Bandanawaz University! I am your 24/7 AI Admissions & Campus Concierge. How can I assist your academic journey today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (open) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  async function handleSend(textToSend) {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) throw new Error("API error");

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "KBNU Admissions Office Contact: You can reach our helpdesk directly at +91 90351 22065 or email admissions@kbn.university.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="group relative flex items-center space-x-3 bg-gradient-to-r from-[#F6C453] via-[#C9962C] to-[#E5AA38] hover:brightness-110 text-[#062A27] font-bold px-5 py-3.5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105"
          aria-label="Toggle AI Admissions Concierge"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#062A27] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#062A27]"></span>
          </span>
          <span className="font-display text-sm tracking-wide">Ask KBNU AI</span>
        </button>
      </div>

      {/* Chat Drawer Overlay */}
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] bg-[#062A27] border border-gold-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[580px] backdrop-blur-xl animate-fadeIn">
          {/* Header */}
          <div className="bg-[#041D1B] px-5 py-4 border-b border-gold-500/20 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="h-9 w-9 rounded-full bg-gold-500/20 border border-gold-500/50 flex items-center justify-center text-gold-300 font-display font-bold">
                AI
              </div>
              <div>
                <h3 className="font-display font-bold text-parchment text-base leading-tight">
                  KBNU AI Concierge
                </h3>
                <p className="text-[10px] font-mono text-gold-400">Online · 24/7 Admissions Desk</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-parchment/60 hover:text-white p-1.5 rounded-lg hover:bg-white/10"
              aria-label="Close concierge drawer"
            >
              ✕
            </button>
          </div>

          {/* Quick Prompt Chips */}
          <div className="bg-[#041D1B]/50 px-4 py-2.5 border-b border-gold-500/15 overflow-x-auto flex space-x-2 gold-scroll">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="whitespace-nowrap text-[11px] font-mono bg-white/5 hover:bg-gold-500/20 text-parchment/80 hover:text-gold-300 border border-gold-500/20 rounded-full px-3 py-1 transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 gold-scroll bg-gradient-to-b from-[#062A27] to-[#041D1B]">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed font-body ${
                    m.role === "user"
                      ? "bg-[#C9962C] text-[#062A27] font-medium rounded-br-none shadow-md"
                      : "bg-white/10 border border-gold-500/20 text-parchment rounded-bl-none"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/10 border border-gold-500/20 text-gold-300 rounded-2xl px-4 py-3 text-xs font-mono animate-pulse">
                  KBNU AI is thinking...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-[#041D1B] border-t border-gold-500/20">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center space-x-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about KBNU admissions..."
                className="flex-1 bg-[#062A27] border border-gold-500/30 rounded-xl px-4 py-2.5 text-xs text-parchment placeholder-parchment/40 outline-none focus:border-gold-400"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-gold-500 hover:bg-gold-600 disabled:opacity-50 text-[#062A27] font-bold p-2.5 rounded-xl text-xs transition-colors"
                aria-label="Send message"
              >
                ➔
              </button>
            </form>
            <div className="mt-2 flex items-center justify-between text-[10px] text-parchment/40 font-mono px-1">
              <span>Powered by KBNU Knowledge Model</span>
              <Link href="/admissions" onClick={() => setOpen(false)} className="text-gold-400 hover:underline">
                Apply Direct ➔
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
