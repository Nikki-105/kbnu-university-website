"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const FACILITIES = [
  {
    id: "hospital",
    title: "KBN Teaching Hospital & Medical College",
    category: "Medical & Clinical Labs",
    description: "A 500+ bed fully equipped super-specialty teaching hospital providing round-the-clock intensive care, operation theaters, and hands-on clinical rotations for MBBS and PG medical scholars.",
    highlights: ["500+ Hospital Beds", "Emergency & Trauma Center", "Advanced Pathology & Imaging"],
    image: "/images/teaching_hospital.png",
  },
  {
    id: "engineering",
    title: "Advanced Engineering & Tech Hub",
    category: "Engineering & Innovation",
    description: "State-of-the-art computer centers, embedded systems laboratories, robotics centers, and civil engineering testing bays supporting cutting-edge undergraduate research.",
    highlights: ["High-Performance Computing Lab", "Robotics & IoT Bay", "Industry Co-Labs"],
    image: "/images/engineering_lab.png",
  },
  {
    id: "library",
    title: "Central University Library",
    category: "Knowledge Center",
    description: "Housing over 75,000 physical volumes, digital research journal access (IEEE, PubMed, Scopus), quiet study pods, and historical manuscript archives.",
    highlights: ["75,000+ Print Books", "Digital Journal Access", "Private Study Capsules"],
    image: "/images/central_library.png",
  },
  {
    id: "sports",
    title: "Khaja Bandanawaz House of Sports",
    category: "Athletics & Fitness",
    description: "Multi-purpose sports complex featuring a synthetic cricket turf, football arena, indoor badminton courts, gymnasium, and athletic tracks.",
    highlights: ["Floodlit Stadium", "Olympic Fitness Gym", "Inter-Varsity Tournaments"],
    image: "/images/sports_house.png",
  },
  {
    id: "hostels",
    title: "Residential Student Blocks",
    category: "Campus Hostels",
    description: "Separate secure residential hostels for men and women equipped with Wi-Fi, modern hygienic dining halls, 24/7 security, and recreational lounges.",
    highlights: ["24/7 Security & Wardens", "High-speed Wi-Fi", "Nutritious Dining Halls"],
    image: "/images/student_life.png",
  },
];

export default function CampusTourModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("hospital");

  if (!isOpen) return null;

  const current = FACILITIES.find((f) => f.id === activeTab) || FACILITIES[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="relative w-full max-w-5xl bg-[#062A27] border border-gold-500/40 rounded-3xl overflow-hidden shadow-2xl text-parchment flex flex-col max-h-[90vh] z-10"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gold-500/20 bg-[#041D1B]">
            <div className="flex items-center space-x-3">
              <span className="h-3 w-3 rounded-full bg-[#F6C453] animate-pulse" />
              <h3 className="font-display text-xl text-[#F6C453] font-semibold">
                KBNU Interactive Campus & Facility Tour
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-parchment/60 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          {/* Modal Body */}
          <div className="grid lg:grid-cols-12 flex-1 overflow-hidden">
            {/* Navigation Sidebar */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-gold-500/20 p-4 bg-[#041D1B]/50 overflow-y-auto space-y-2 gold-scroll">
              <p className="eyebrow text-gold-400/70 text-[10px] px-3 mb-2">Explore Facilities</p>
              {FACILITIES.map((fac) => (
                <button
                  key={fac.id}
                  onClick={() => setActiveTab(fac.id)}
                  className={`relative w-full text-left px-4 py-3 rounded-2xl transition-all duration-200 ${
                    activeTab === fac.id
                      ? "bg-[#C9962C] text-[#062A27] font-semibold shadow-lg"
                      : "hover:bg-white/5 text-parchment/80 hover:text-white"
                  }`}
                >
                  <p className="text-xs font-mono opacity-70 uppercase">{fac.category}</p>
                  <p className="font-display text-base leading-tight mt-0.5">{fac.title}</p>
                </button>
              ))}
            </div>

            {/* Interactive Display Area */}
            <div className="lg:col-span-8 p-5 sm:p-8 flex flex-col justify-between overflow-y-auto bg-gradient-to-br from-[#062A27] via-[#041D1B] to-[#021312] gold-scroll">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="space-y-5"
                >
                  {/* Responsive Real Facility Image */}
                  <div className="relative w-full h-52 sm:h-64 rounded-2xl overflow-hidden border border-gold-500/30 shadow-xl group">
                    <Image
                      src={current.image}
                      alt={current.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 600px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#062A27] via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center">
                      <span className="inline-block px-3 py-1 rounded-full bg-gold-500/20 backdrop-blur-md border border-gold-500/40 text-gold-300 text-xs font-mono uppercase tracking-wider">
                        {current.category}
                      </span>
                      <span className="text-[11px] font-mono text-parchment/70 bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md">
                        KBNU Campus Verified
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl text-parchment font-bold mb-3">
                      {current.title}
                    </h2>
                    <p className="text-parchment/85 text-sm sm:text-base leading-relaxed font-light">
                      {current.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="eyebrow text-gold-400 text-xs">Facility Highlights</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {current.highlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white/5 border border-gold-500/20 rounded-xl p-2.5 text-center text-xs font-medium text-parchment/90 shadow-sm"
                        >
                          ✓ {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Actions */}
              <div className="mt-6 pt-5 border-t border-gold-500/20 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-mono text-parchment/60">
                  Location: KBNU Campus, Kalaburagi
                </span>
                <a
                  href="/admissions"
                  onClick={onClose}
                  className="bg-gold-500 hover:bg-gold-600 text-teal-950 font-bold px-6 py-2.5 rounded-full text-xs transition-all shadow-md hover:scale-105"
                >
                  Apply for Programs in this Faculty →
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
