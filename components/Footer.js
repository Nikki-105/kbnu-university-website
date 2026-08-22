import Link from "next/link";
import { university, faculties } from "@/lib/siteData";

export default function Footer() {
  return (
    <footer className="bg-[#041D1B] text-parchment/85 border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <span className="h-8 w-8 rounded-full border border-gold-500/70 bg-gold-500/10 flex items-center justify-center text-[#F6C453] font-display font-bold text-base">
              K
            </span>
            <span className="font-display font-bold text-xl text-parchment">
              {university.shortName}
            </span>
          </div>
          <p className="text-xs text-parchment/65 leading-relaxed font-light">
            {university.name} is a {university.status.toLowerCase()}, based in {university.city}.
          </p>
          <p className="text-[11px] font-mono text-gold-400">
            UGC Recognized & State Legislature Act 18
          </p>
        </div>

        <div>
          <p className="eyebrow text-gold-400 text-xs mb-4">Quick Navigation</p>
          <ul className="space-y-2 text-xs font-medium">
            <li><Link href="/about" className="hover:text-gold-300 transition-colors">About KBNU</Link></li>
            <li><Link href="/academics" className="hover:text-gold-300 transition-colors">Academic Faculties</Link></li>
            <li><Link href="/admissions" className="hover:text-gold-300 transition-colors">Admissions 2026</Link></li>
            <li><Link href="/research" className="hover:text-gold-300 transition-colors">Research & Innovation</Link></li>
            <li><Link href="/student-life" className="hover:text-gold-300 transition-colors">Campus & Hostels</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold-400 text-xs mb-4">Featured Faculties</p>
          <ul className="space-y-2 text-xs text-parchment/75">
            {faculties.slice(0, 5).map((f) => (
              <li key={f.slug}>
                <a href={`/academics#${f.slug}`} className="hover:text-gold-300 transition-colors">
                  {f.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-gold-400 text-xs mb-4">University Desk</p>
          <ul className="space-y-2.5 text-xs text-parchment/70 font-light">
            <li>📍 {university.address}</li>
            <li>
              📞 <a href={`tel:${university.phone}`} className="hover:text-gold-300 transition-colors font-mono">{university.phone}</a>
            </li>
            <li>
              ✉️ <a href={`mailto:${university.email}`} className="hover:text-gold-300 transition-colors font-mono">{university.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold-500/15 bg-[#021312]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-parchment/50 font-mono">
          <p>© {new Date().getFullYear()} {university.name}, Kalaburagi. All Rights Reserved.</p>
          <p className="text-gold-400/80">Est. {university.founded} · {university.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
