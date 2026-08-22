"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { university, faculties } from "@/lib/siteData";
import SearchModal from "@/components/SearchModal";
import CampusTourModal from "@/components/CampusTourModal";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/academics", label: "Academics", mega: true },
  { href: "/admissions", label: "Admissions" },
  { href: "/research", label: "Research" },
  { href: "/student-life", label: "Student Life" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#062A27]/90 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.3)] border-b border-gold-500/30"
            : "bg-[#062A27] border-b border-gold-500/15"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="h-10 w-10 rounded-full border-2 border-gold-500/80 bg-gold-500/10 flex items-center justify-center text-[#F6C453] font-display text-xl font-bold shadow-md transition-transform group-hover:scale-105">
                K
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-semibold text-parchment text-lg sm:text-xl tracking-wide group-hover:text-gold-300 transition-colors">
                  {university.shortName}
                </span>
                <span className="hidden sm:block text-[10px] text-gold-300/80 font-mono tracking-widest uppercase">
                  {university.tagline}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1" aria-label="Primary">
              {NAV_LINKS.map((link) =>
                link.mega ? (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onMouseLeave={() => setMegaOpen(false)}
                  >
                    <Link
                      href={link.href}
                      className="px-3.5 py-2 text-sm font-medium text-parchment/90 hover:text-gold-400 transition-colors rounded-lg hover:bg-white/5"
                      aria-expanded={megaOpen}
                    >
                      {link.label} ▾
                    </Link>
                    {megaOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[680px]">
                        <div className="bg-[#041D1B] border border-gold-500/40 rounded-2xl shadow-2xl p-6 grid grid-cols-2 gap-3 backdrop-blur-xl">
                          <div className="col-span-2 pb-2 border-b border-gold-500/20 flex justify-between items-center">
                            <span className="eyebrow text-gold-400 text-xs">Nine Faculties of Academic Excellence</span>
                            <span className="text-xs text-parchment/60 font-mono">50+ Programs</span>
                          </div>
                          {faculties.map((f) => (
                            <Link
                              key={f.slug}
                              href={`/academics#${f.slug}`}
                              className="p-3 rounded-xl hover:bg-white/10 transition-all border border-transparent hover:border-gold-500/30 group"
                            >
                              <p className="text-parchment text-sm font-medium group-hover:text-gold-300 transition-colors">
                                {f.name}
                              </p>
                              <p className="text-parchment/60 text-xs mt-1 line-clamp-1">
                                {f.programs.join(" · ")}
                              </p>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3.5 py-2 text-sm font-medium text-parchment/90 hover:text-gold-400 transition-colors rounded-lg hover:bg-white/5"
                  >
                    {link.label}
                  </Link>
                )
              )}
              <button
                onClick={() => setTourOpen(true)}
                className="px-3.5 py-2 text-xs font-mono text-gold-300 hover:text-white transition-colors bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 rounded-lg ml-2"
              >
                🌐 Campus 360°
              </button>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center gap-2 text-parchment/80 hover:text-gold-300 border border-gold-500/30 hover:border-gold-400/70 rounded-full pl-3.5 pr-2.5 py-1.5 text-xs font-medium transition-all bg-white/5 hover:bg-white/10"
                aria-label="Search with AI"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                Search AI
                <kbd className="text-[10px] bg-gold-500/20 text-gold-300 border border-gold-500/40 rounded px-1.5 py-0.5 font-mono">⌘K</kbd>
              </button>

              <Link
                href="/admissions"
                className="hidden sm:inline-flex bg-gradient-to-r from-[#F6C453] via-[#C9962C] to-[#E5AA38] hover:brightness-110 text-[#062A27] text-xs uppercase tracking-wider font-bold px-5 py-2.5 rounded-full shadow-lg transition-transform hover:scale-[1.03]"
              >
                Apply 2026
              </Link>

              {/* Mobile menu button */}
              <button
                className="lg:hidden text-parchment p-2 rounded-lg border border-gold-500/20"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12" /></svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-[#041D1B] border-t border-gold-500/30 px-4 pb-6 pt-3 space-y-3">
            <button
              onClick={() => { setSearchOpen(true); setMobileOpen(false); }}
              className="w-full flex items-center justify-between text-parchment/80 border border-gold-500/30 rounded-xl px-4 py-2.5 text-sm bg-white/5"
            >
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
                Search KBNU with AI
              </span>
              <kbd className="text-[10px] bg-gold-500/20 text-gold-300 px-2 py-0.5 rounded font-mono">⌘K</kbd>
            </button>

            <button
              onClick={() => { setTourOpen(true); setMobileOpen(false); }}
              className="w-full text-center text-xs font-mono text-gold-300 py-2.5 border border-gold-500/30 rounded-xl bg-gold-500/10"
            >
              🌐 Open 360° Campus Tour
            </button>

            <nav className="flex flex-col space-y-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-3 text-parchment/90 border-b border-white/5 text-base font-medium hover:text-gold-300"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/admissions"
                onClick={() => setMobileOpen(false)}
                className="mt-4 text-center bg-gold-500 text-teal-950 font-bold px-4 py-3 rounded-xl text-sm shadow-lg uppercase tracking-wider"
              >
                Apply Now for 2026
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Modals */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <CampusTourModal isOpen={tourOpen} onClose={() => setTourOpen(false)} />
    </>
  );
}
