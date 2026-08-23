import PageHero from "@/components/PageHero";
import { university } from "@/lib/siteData";
import Image from "next/image";
import TiltCard from "@/components/TiltCard";
import { MotionReveal } from "@/components/MotionReveal";

export const metadata = { title: "About | KBNU" };

const governance = [
  { role: "Visitor", note: "Governor of Karnataka, per the university's founding act" },
  { role: "Chancellor", note: "Presides over the university's overall vision and academic charter" },
  { role: "Vice Chancellor", note: "Chief academic and executive officer" },
  { role: "Pro Vice Chancellor", note: "Supports academic administration across all 9 faculties" },
  { role: "Registrar", note: "Oversees administrative operations and admissions" },
  { role: "Finance Officer", note: "Manages university finances and development grants" },
  { role: "Controller of Examinations", note: "Oversees examinations and academic certifications" },
];

const bodies = [
  "Board of Governors",
  "Board of Management",
  "Academic Council",
  "Finance Committee",
  "Board of Studies",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Established 2018 · Kalaburagi"
        title="About Khaja Bandanawaz University"
        body="A religious minority university established by Act No. 18 of the Karnataka State Legislature, carrying forward a legacy of learning rooted in Kalaburagi's Deccani heritage."
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <MotionReveal className="lg:col-span-7 space-y-5">
            <span className="eyebrow text-[#C9962C] text-xs font-mono">Our Purpose</span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#062A27]">
              Educating Humanity
            </h2>
            <p className="text-ink/80 leading-relaxed text-base font-light">
              Khaja Bandanawaz University is a research-oriented institution dedicated to the betterment of humanity — building capable professionals across Medicine, Engineering, Nursing, Law, Education, Management and the Sciences, while pairing rigorous coursework with sustainability, skill development, and physical fitness.
            </p>
            <p className="text-ink/80 leading-relaxed text-base font-light">
              The university takes its name from Hazrat Khaja Bandanawaz Gesudaraz, the revered Sufi scholar of Kalaburagi, whose legacy of learning and service continues to inform the institution's mission today.
            </p>
          </MotionReveal>

          <MotionReveal className="lg:col-span-5" delay={0.2}>
            <TiltCard maxRotation={8}>
              <div className="relative w-full h-[360px] rounded-3xl overflow-hidden border-2 border-gold-500/40 shadow-2xl group">
                <Image
                  src="/images/hero_campus.png"
                  alt="Khaja Bandanawaz University Campus"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062A27] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 bg-[#041D1B]/85 backdrop-blur-md p-4 rounded-2xl border border-gold-500/30 text-parchment">
                  <p className="eyebrow text-gold-300 text-[10px]">Legislative Charter</p>
                  <p className="font-display font-semibold text-parchment text-base">Act No. 18 of Karnataka State</p>
                  <p className="text-xs text-parchment/70 font-light mt-0.5">56,676 m² Main Campus Grounds</p>
                </div>
              </div>
            </TiltCard>
          </MotionReveal>
        </div>
      </section>

      {/* Governance & Leadership */}
      <section className="bg-[#062A27] py-20 text-parchment border-t border-gold-500/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal className="text-center max-w-2xl mx-auto">
            <span className="eyebrow text-gold-400 text-xs block mb-2">Governance & Leadership</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-parchment">
              Administration & Statutory Bodies
            </h2>
          </MotionReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {governance.map((g, idx) => (
              <MotionReveal key={g.role} delay={idx * 0.08}>
                <div className="bg-[#041D1B] rounded-2xl border border-gold-500/25 p-5 shadow-lg hover:border-gold-400 transition-all">
                  <p className="font-display font-bold text-lg text-gold-300">{g.role}</p>
                  <p className="text-xs text-parchment/75 mt-1.5 leading-relaxed font-light">{g.note}</p>
                </div>
              </MotionReveal>
            ))}
          </div>

          <div className="pt-6 text-center border-t border-gold-500/20">
            <p className="eyebrow text-gold-400 text-xs mb-4">Statutory Councils & Boards</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {bodies.map((b) => (
                <span key={b} className="text-xs font-mono bg-white/5 border border-gold-500/25 rounded-full px-4 py-2 text-gold-300">
                  ✓ {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
