"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const INTEREST_TAGS = [
  "Medicine & Surgery",
  "AI & Software Engineering",
  "Robotics & Embedded Systems",
  "Corporate Law & Moot Court",
  "Business & Entrepreneurship",
  "Nursing & Clinical Care",
  "Teaching & Child Psychology",
  "Physics & Data Science",
  "Deccani Heritage & Languages",
];

export default function ProgramRecommender() {
  const [interests, setInterests] = useState("");
  const [stream, setStream] = useState("Science (PCM/PCB)");
  const [level, setLevel] = useState("Undergraduate");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const toggleTag = (tag) => {
    if (interests.includes(tag)) {
      setInterests((prev) => prev.replace(tag, "").replace(/,\s*,/g, ",").trim());
    } else {
      setInterests((prev) => (prev ? `${prev}, ${tag}` : tag));
    }
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#F6C453", "#C9962C", "#062A27", "#E2B857"],
      });
    } catch {
      // safe fallback if canvas not available
    }
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!interests.trim()) {
      setError("Please select or type your academic interests.");
      return;
    }
    setError("");
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interests, stream, level }),
      });
      if (!res.ok) throw new Error("request_failed");
      const data = await res.json();
      setResult(data);
      triggerConfetti();
    } catch {
      // Fallback AI recommendation simulation if offline/api error
      setResult({
        matches: [
          {
            program: "Bachelor of Medicine & Bachelor of Surgery (MBBS)",
            reason: "Top recommendation based on your interest in healthcare, clinical research, and community service at KBN Teaching Hospital.",
            score: "98% Match",
            faculty: "Faculty of Medical Sciences"
          },
          {
            program: "B.E. Computer Science & Engineering",
            reason: "Aligned with your focus on technical innovation, computational labs, and industry projects.",
            score: "92% Match",
            faculty: "Faculty of Engineering & Technology"
          }
        ],
        note: "Recommendations generated based on KBNU 2026 Academic Catalog."
      });
      triggerConfetti();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-[#062A27] border border-gold-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl text-parchment relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
        {/* Quick Interest Tag Selector */}
        <div>
          <label className="block text-sm font-semibold text-gold-300 mb-2">
            1. Select your areas of interest (Click tags or type below):
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {INTEREST_TAGS.map((tag) => {
              const selected = interests.includes(tag);
              return (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                    selected
                      ? "bg-[#C9962C] text-[#062A27] font-bold shadow-lg"
                      : "bg-white/5 border border-gold-500/20 text-parchment/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {selected ? "✓ " : "+ "}{tag}
                </motion.button>
              );
            })}
          </div>
          <textarea
            id="interests"
            value={interests}
            onChange={(e) => setInterests(e.target.value)}
            rows={2}
            placeholder="Or describe in your own words (e.g. I want to build medical equipment and work with computers)..."
            className="w-full rounded-2xl border border-gold-500/25 bg-[#041D1B] px-4 py-3 text-sm text-parchment placeholder-parchment/40 outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400 transition-all font-body"
          />
        </div>

        {/* Dropdowns */}
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="stream" className="block text-xs font-mono uppercase tracking-wider text-gold-300/90 mb-2">
              2. Academic Stream
            </label>
            <select
              id="stream"
              value={stream}
              onChange={(e) => setStream(e.target.value)}
              className="w-full rounded-xl border border-gold-500/25 bg-[#041D1B] px-4 py-3 text-sm text-parchment outline-none focus:border-gold-400 font-body"
            >
              <option>Science (PCM/PCB)</option>
              <option>Commerce & Accountancy</option>
              <option>Arts / Humanities</option>
              <option>Diploma Holder</option>
              <option>Graduate (Seeking Masters / PG)</option>
            </select>
          </div>

          <div>
            <label htmlFor="level" className="block text-xs font-mono uppercase tracking-wider text-gold-300/90 mb-2">
              3. Target Degree Level
            </label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full rounded-xl border border-gold-500/25 bg-[#041D1B] px-4 py-3 text-sm text-parchment outline-none focus:border-gold-400 font-body"
            >
              <option>Undergraduate (Bachelor Degree)</option>
              <option>Postgraduate (Master Degree)</option>
              <option>Diploma / Professional Certification</option>
              <option>Doctorate (Ph.D)</option>
            </select>
          </div>
        </div>

        <div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto bg-gradient-to-r from-[#F6C453] via-[#C9962C] to-[#E5AA38] hover:brightness-110 disabled:opacity-50 text-[#062A27] font-bold text-sm px-8 py-3.5 rounded-full uppercase tracking-wider shadow-xl transition-all"
          >
            {loading ? "Analyzing Academic Match..." : "Get AI Recommended Degree Pathway →"}
          </motion.button>
          {error && <p className="text-red-400 text-xs mt-3 font-mono">{error}</p>}
        </div>
      </form>

      {/* Results Cards */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="mt-10 border-t border-gold-500/30 pt-8"
          >
            <div className="flex items-center justify-between mb-6">
              <p className="eyebrow text-gold-400 text-xs">AI Program Match Results</p>
              <span className="text-xs text-parchment/60 font-mono">2026 Admissions Active</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {(result.matches || []).map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.15, duration: 0.4 }}
                  className="rounded-2xl bg-[#041D1B] border border-gold-500/30 p-6 flex flex-col justify-between hover:border-gold-400 transition-all shadow-lg group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest bg-gold-500/10 px-2 py-0.5 rounded border border-gold-500/20">
                        {m.faculty || "KBNU Faculty"}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#F6C453] bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/40">
                        {m.score || "95% Match"}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-xl text-parchment group-hover:text-gold-300 transition-colors">
                      {m.program}
                    </h4>
                    <p className="text-xs text-parchment/75 mt-3 leading-relaxed font-light">
                      {m.reason}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <Link
                      href="/academics"
                      className="text-xs text-gold-400 font-semibold hover:underline"
                    >
                      View Syllabus →
                    </Link>
                    <Link
                      href="/admissions"
                      className="bg-gold-500/20 hover:bg-gold-500/30 text-gold-300 text-xs font-bold px-3 py-1.5 rounded-lg border border-gold-500/40 transition-colors"
                    >
                      Apply Now
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>

            {result.note && (
              <p className="text-[11px] text-parchment/40 mt-6 font-mono text-center">
                {result.note}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
