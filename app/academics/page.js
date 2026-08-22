import PageHero from "@/components/PageHero";
import { faculties } from "@/lib/siteData";
import Link from "next/link";
import Image from "next/image";

export const metadata = { title: "Academics | KBNU" };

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

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Doctoral · Postgraduate · Undergraduate · Diploma"
        title="Explore Your Academic Pathway"
        body="Nine faculties spanning Medicine, Engineering, Nursing, Law, Education, Commerce & Management, Sciences, Arts and Languages."
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {faculties.map((f, idx) => {
          const imgPath = FACULTY_IMAGES[f.slug] || "/images/hero_campus.png";
          return (
            <div
              key={f.slug}
              id={f.slug}
              className="scroll-mt-28 grid lg:grid-cols-12 gap-8 items-center border-b border-[#062A27]/10 pb-16 last:border-0"
            >
              {/* Image Column */}
              <div className="lg:col-span-5 relative h-60 sm:h-72 w-full rounded-3xl overflow-hidden border border-gold-500/30 shadow-xl group">
                <Image
                  src={imgPath}
                  alt={f.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062A27]/80 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 text-xs font-mono text-gold-300 font-bold bg-[#062A27]/90 px-3 py-1 rounded-full border border-gold-500/30">
                  {f.programs.length} Active Degrees
                </span>
              </div>

              {/* Information Column */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="font-mono text-gold-600 font-bold text-sm bg-gold-50 px-3 py-1 rounded-md border border-gold-200">
                    Faculty {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#062A27]">
                  {f.name}
                </h2>
                <p className="text-ink/80 text-base leading-relaxed font-light">
                  {f.summary}
                </p>

                <div className="bg-white border border-[#062A27]/10 rounded-2xl p-5 shadow-sm space-y-3">
                  <p className="eyebrow text-[#C9962C] text-xs">Degree Options</p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {f.programs.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-[#062A27] font-medium">
                        <span className="h-2 w-2 rounded-full bg-[#C9962C] shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-[#062A27]/5 flex justify-between items-center">
                    <Link
                      href="/admissions"
                      className="text-xs font-bold text-[#062A27] hover:text-[#C9962C] uppercase tracking-wider underline underline-offset-4"
                    >
                      Check Eligibility & Apply →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
