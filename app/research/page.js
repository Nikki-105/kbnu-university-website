import PageHero from "@/components/PageHero";
import { researchAreas } from "@/lib/siteData";

export const metadata = { title: "Research | KBNU" };

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & Collaboration"
        title="To help the world become a better place"
        body="Research at KBNU spans clinical medicine, applied engineering, the humanities and Islamic studies — carried out across faculties, the teaching hospital, and community programs."
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 gap-5">
          {researchAreas.map((r) => (
            <div key={r.title} className="bg-white/70 border border-teal-800/10 rounded-2xl p-6">
              <p className="font-display text-xl text-teal-800">{r.title}</p>
              <p className="text-sm text-ink/65 mt-2 leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-teal-800 rounded-2xl p-8 sm:p-10 text-center relative overflow-hidden">
          <p className="relative font-display text-parchment text-2xl sm:text-3xl">
            Academic collaborations
          </p>
          <p className="relative text-parchment/70 mt-3 max-w-xl mx-auto text-sm leading-relaxed">
            KBNU partners with hospitals, industry, and academic bodies to
            extend research and placement opportunities beyond the campus —
            details are maintained by each faculty's department office.
          </p>
        </div>
      </section>
    </>
  );
}
