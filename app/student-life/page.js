import PageHero from "@/components/PageHero";
import { studentLife } from "@/lib/siteData";
import Image from "next/image";

export const metadata = { title: "Student Life | KBNU" };

const LIFE_IMAGES = {
  Hostels: "/images/student_life.png",
  Sports: "/images/sports_house.png",
  "Health Facilities": "/images/teaching_hospital.png",
  "Clubs & Societies": "/images/student_life.png",
  "Wellness & Counseling": "/images/hero_campus.png",
  Library: "/images/central_library.png",
};

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        eyebrow="Beyond the Classroom"
        title="Life on the KBNU Campus"
        body="A fully Wi-Fi enabled green campus with hostels, sports stadium, health services, and student support built around a vibrant academic calendar."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {studentLife.map((s) => {
            const imgPath = LIFE_IMAGES[s.title] || "/images/student_life.png";
            return (
              <div
                key={s.title}
                className="bg-white border border-[#062A27]/10 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="relative h-48 w-full overflow-hidden bg-[#062A27]/10">
                  <Image
                    src={imgPath}
                    alt={s.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-xs font-mono text-gold-300 font-bold bg-[#062A27]/80 backdrop-blur-md px-3 py-1 rounded-md">
                    {s.title}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-2xl text-[#062A27]">
                      {s.title}
                    </h3>
                    <p className="text-sm text-ink/75 mt-2 leading-relaxed font-light">
                      {s.body}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#062A27]/5 text-[11px] font-mono text-gold-600 font-semibold">
                    ✓ On-Campus Facility
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#062A27] py-20 relative overflow-hidden text-parchment">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="eyebrow text-gold-400 text-xs block">Student Safety & Governance</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-parchment">
            Grievance Redressal, Anti-Ragging & Equal Opportunity Cells
          </h2>
          <p className="text-parchment/75 text-base leading-relaxed font-light max-w-2xl mx-auto">
            KBNU maintains dedicated committees for student grievances, anti-ragging enforcement, and equal-opportunity access, alongside a Counseling & Wellness Centre for personal support throughout the academic year.
          </p>
        </div>
      </section>
    </>
  );
}
