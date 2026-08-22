"use client";

import { useEffect, useState, useRef } from "react";

export default function StatTicker({ stats = [] }) {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef} className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-gold-500/30 rounded-2xl overflow-hidden shadow-2xl border border-gold-500/40">
      {stats.map((s, index) => (
        <div
          key={s.label}
          className="relative group bg-[#062A27]/90 hover:bg-[#062A27] px-5 py-7 text-center transition-colors duration-300 backdrop-blur-md"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <p className="font-display font-bold text-3xl sm:text-4xl text-[#F6C453] tracking-wide transition-transform duration-300 group-hover:scale-105">
            {isVisible ? s.value : "0"}
          </p>
          <p className="eyebrow text-parchment/65 text-[11px] mt-2 tracking-widest group-hover:text-gold-300">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}
