"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import GeoPattern from "@/components/GeoPattern";
import HeroCanvas from "@/components/HeroCanvas";
import StatTicker from "@/components/StatTicker";
import PlacementTicker from "@/components/PlacementTicker";
import ProgramRecommender from "@/components/ProgramRecommender";
import CampusTourModal from "@/components/CampusTourModal";
import TiltCard from "@/components/TiltCard";
import { MotionReveal, MotionStagger } from "@/components/MotionReveal";
import { university, stats, faculties } from "@/lib/siteData";

const FACULTY_IMAGES = {
  medicine: "/images/teaching_hospital.png",
  engineering: "/images/engineering_lab.png",
  sciences: "/images/central_library.png",
  "commerce-management": "/images/student_life.png",
  nursing: "/images/teaching_hospital.png",
  law: "/images/hero_campus.png",
  education: "/images/central_library.png",
  "arts-humanities": "/images/hero_campus.png",
  languages: "/images/central_library.png",
};

export default function HomePage() {
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <>
      {/* HERO SECTION — Flagship Inscription against Interactive Gold Lattice Canvas & Real Campus Photography */}
      <section className="relative overflow-hidden bg-[#062A27] text-parchment py-16 sm:py-24">
        <HeroCanvas className="absolute inset-0 z-0" />
        <GeoPattern className="absolute inset-0 opacity-[0.06] pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062A27]/70 via-[#062A27]/50 to-[#062A27] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text Content with Motion Reveal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Floating Gold Badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="inline-flex items-center space-x-2 bg-gold-500/10 border border-gold-500/30 backdrop-blur-md px-4 py-1.5 rounded-full"
            >
              <span className="h-2 w-2 rounded-full bg-[#F6C453] animate-pulse" />
              <span className="eyebrow text-gold-300 text-xs font-mono tracking-widest">
                Est. {university.founded} · {university.city}
              </span>
            </motion.div>

            {/* Main Title */}
            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight text-parchment drop-shadow-md">
              Educating <span className="gold-gradient-text">Humanity</span>
            </h1>

            <p className="text-parchment/85 text-base sm:text-lg leading-relaxed font-light max-w-2xl mx-auto lg:mx-0">
              Khaja Bandanawaz University is a research-intensive minority university in Kalaburagi, shaping leaders across Medical Sciences, Engineering, Law, Nursing, Sciences, Management, and the Humanities.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/admissions"
                  className="inline-block bg-gradient-to-r from-[#F6C453] via-[#C9962C] to-[#E5AA38] hover:brightness-110 text-[#062A27] font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-2xl transition-all"
                >
                  Apply for 2026 Admissions →
                </Link>
              </motion.div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTourOpen(true)}
                className="border border-gold-500/40 hover:border-gold-400 bg-white/5 hover:bg-white/10 text-parchment font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-full transition-all flex items-center gap-2 backdrop-blur-md"
              >
                <span>🌐</span> Explore Campus 360°
              </motion.button>
            </div>
          </motion.div>

          {/* Right Column: Hero Real Campus Card with 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <TiltCard maxRotation={10}>
              <div className="relative w-full h-[320px] sm:h-[420px] rounded-3xl overflow-hidden border-2 border-gold-500/40 shadow-2xl group">
                <Image
                  src="/images/hero_campus.png"
                  alt="Khaja Bandanawaz University Main Campus"
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062A27] via-[#062A27]/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-[#041D1B]/85 backdrop-blur-md p-4 rounded-2xl border border-gold-500/30">
                  <p className="eyebrow text-gold-300 text-[10px]">KBNU Flagship Landmark</p>
                  <p className="font-display font-semibold text-parchment text-lg">Main Academic Campus</p>
                  <p className="text-xs text-parchment/70 font-light mt-0.5">Rauza-e-Buzurg, Kalaburagi, Karnataka</p>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Dynamic Animated Stat Strip */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
          <MotionReveal delay={0.3}>
            <StatTicker stats={stats} />
          </MotionReveal>
        </div>
      </section>

      {/* INFINITE MARQUEE TICKER */}
      <PlacementTicker />

      {/* FACULTIES SECTION WITH REAL CAMPUS IMAGES & 3D TILT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <MotionReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="eyebrow text-[#C9962C] text-xs font-mono mb-2 block">
                Academic Excellence
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#062A27]">
                Nine Faculties, One Purpose
              </h2>
            </div>
            <Link
              href="/academics"
              className="text-sm font-semibold text-[#062A27] hover:text-[#C9962C] underline underline-offset-8 transition-colors"
            >
              Browse All 50+ Degree Programs →
            </Link>
          </div>
        </MotionReveal>

        {/* Faculties Grid with Motion Stagger & 3D Tilt */}
        <MotionStagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculties.map((f) => {
            const facultyImg = FACULTY_IMAGES[f.slug] || "/images/hero_campus.png";
            return (
              <motion.div
                key={f.slug}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                }}
              >
                <TiltCard maxRotation={6}>
                  <Link
                    href={`/academics#${f.slug}`}
                    className="group relative bg-white border border-[#062A27]/10 rounded-3xl overflow-hidden hover:border-gold-500/60 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full"
                  >
                    {/* Image Header */}
                    <div className="relative w-full h-44 overflow-hidden bg-[#062A27]/10">
                      <Image
                        src={facultyImg}
                        alt={f.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 400px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center">
                        <span className="text-[10px] font-mono text-gold-300 bg-[#062A27]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-gold-500/30">
                          {f.programs.length} Programs
                        </span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-display font-bold text-2xl text-[#062A27] group-hover:text-[#C9962C] transition-colors leading-tight">
                          {f.name}
                        </h3>
                        <p className="text-xs text-ink/75 mt-2 leading-relaxed font-light line-clamp-3">
                          {f.summary}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#062A27]/5">
                        <p className="text-[11px] font-mono text-[#062A27]/80 font-medium">
                          {f.programs.join(" · ")}
                        </p>
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </motion.div>
            );
          })}
        </MotionStagger>
      </section>

      {/* INTERACTIVE SPATIAL CAMPUS BANNER WITH REAL GALLERY PREVIEW */}
      <section className="bg-gradient-to-r from-[#041D1B] via-[#062A27] to-[#021312] text-parchment py-20 relative overflow-hidden">
        <GeoPattern className="absolute inset-0 opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <MotionReveal className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <span className="eyebrow text-gold-400 text-xs block">
              56,676 m² Campus Infrastructure
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-parchment leading-tight">
              Explore KBNU Teaching Hospital, Engineering Labs & Library Facilities
            </h2>
            <p className="text-parchment/80 text-base font-light leading-relaxed">
              Take a self-guided spatial walk through our state-of-the-art academic centers, clinical super-specialty hospital, research labs, and residential student blocks.
            </p>
            <div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTourOpen(true)}
                className="bg-gradient-to-r from-[#F6C453] via-[#C9962C] to-[#E5AA38] hover:brightness-110 text-[#062A27] font-bold text-xs uppercase tracking-wider px-8 py-4 rounded-full shadow-2xl transition-all"
              >
                Launch Interactive 360° Tour →
              </motion.button>
            </div>
          </MotionReveal>

          {/* Right Column: Image Grid Gallery */}
          <MotionStagger className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              { title: "Teaching Hospital", src: "/images/teaching_hospital.png" },
              { title: "Robotics & AI Labs", src: "/images/engineering_lab.png" },
              { title: "Central Library", src: "/images/central_library.png" },
              { title: "House of Sports", src: "/images/sports_house.png" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, scale: 0.9 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
                }}
              >
                <TiltCard maxRotation={8}>
                  <div className="relative h-44 sm:h-52 rounded-2xl overflow-hidden border border-gold-500/30 shadow-lg group">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="300px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 text-xs font-display font-bold text-gold-300">
                      {item.title}
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </MotionStagger>
        </div>
      </section>

      {/* AI PROGRAM RECOMMENDER */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24" id="recommender">
        <MotionReveal className="text-center mb-12">
          <span className="eyebrow text-[#C9962C] text-xs font-mono mb-2 block">
            AI Academic Pathfinder
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#062A27]">
            Find Your Ideal Degree Match
          </h2>
          <p className="text-ink/75 mt-3 max-w-2xl mx-auto text-base font-light">
            Select your passions, target field, and current stream to generate personalized AI program recommendations from KBNU’s 9 faculties.
          </p>
        </MotionReveal>

        <ProgramRecommender />
      </section>

      {/* LEGACY QUOTE SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <MotionReveal>
          <div className="bg-[#062A27] border border-gold-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl text-parchment relative overflow-hidden">
            <p className="font-display italic text-2xl sm:text-3xl text-gold-300 leading-relaxed">
              “Knowledge, in KBNU's founding tradition, begins with reading and is carried forward by the pen — a reminder of why teaching, scientific inquiry, and service sit at the university's core.”
            </p>
            <p className="mt-6 text-xs font-mono text-parchment/60 uppercase tracking-widest">
              — Inspired by the heritage of Khaja Bandanawaz Gesudaraz
            </p>
          </div>
        </MotionReveal>
      </section>

      {/* Campus Tour Modal */}
      <CampusTourModal isOpen={tourOpen} onClose={() => setTourOpen(false)} />
    </>
  );
}
