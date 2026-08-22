"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Fuse from "fuse.js";
import { searchIndex } from "@/lib/siteData";

const fuse = new Fuse(searchIndex, {
  keys: ["title", "section", "body"],
  threshold: 0.45,
  ignoreLocation: true,
});

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    if (!query.trim()) {
      setResults(searchIndex);
    } else {
      const res = fuse.search(query).map((r) => r.item);
      setResults(res);
    }
  }, [query]);

  if (!open) return null;

  const categories = ["All", "Academics", "Admissions", "Research", "Campus", "About"];

  const filteredResults = activeCategory === "All"
    ? results
    : results.filter(r => r.section === activeCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-black/75 backdrop-blur-md">
      <div
        className="w-full max-w-2xl bg-[#062A27] border border-gold-500/40 rounded-3xl overflow-hidden shadow-2xl text-parchment"
        role="dialog"
        aria-modal="true"
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-gold-500/20 bg-[#041D1B]">
          <svg className="w-5 h-5 text-gold-400 mr-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs, faculties, admissions, hostels..."
            className="w-full bg-transparent text-parchment placeholder-parchment/50 outline-none text-base font-body"
            autoFocus
          />
          <button
            onClick={onClose}
            className="text-xs font-mono bg-white/10 hover:bg-white/20 text-parchment px-2.5 py-1 rounded-md transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 px-5 py-3 border-b border-gold-500/15 bg-[#041D1B]/50 overflow-x-auto gold-scroll">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-mono transition-colors whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-[#C9962C] text-[#062A27] font-semibold"
                  : "bg-white/5 text-parchment/70 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[50vh] overflow-y-auto p-4 space-y-2 gold-scroll bg-gradient-to-b from-[#062A27] to-[#041D1B]">
          {filteredResults.length === 0 ? (
            <div className="text-center py-10 text-parchment/60">
              <p className="text-sm">No matching pages or programs found.</p>
              <p className="text-xs mt-1 text-gold-400/80">Try searching "Medicine", "MBBS", "Hostels", or "Law".</p>
            </div>
          ) : (
            filteredResults.map((item, idx) => (
              <Link
                key={idx}
                href={item.url}
                onClick={onClose}
                className="block p-3.5 rounded-2xl hover:bg-white/10 border border-transparent hover:border-gold-500/30 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <p className="font-display font-medium text-base text-parchment group-hover:text-gold-300 transition-colors">
                    {item.title}
                  </p>
                  <span className="text-[10px] font-mono uppercase bg-gold-500/15 text-gold-300 px-2 py-0.5 rounded border border-gold-500/30">
                    {item.section}
                  </span>
                </div>
                <p className="text-xs text-parchment/65 mt-1 line-clamp-2 leading-relaxed">
                  {item.body}
                </p>
              </Link>
            ))
          )}
        </div>

        {/* Command Footer */}
        <div className="px-5 py-3 border-t border-gold-500/20 bg-[#041D1B] flex items-center justify-between text-xs text-parchment/50 font-mono">
          <span>KBNU AI Omni-Search Engine</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
