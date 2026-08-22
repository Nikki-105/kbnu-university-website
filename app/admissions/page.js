import PageHero from "@/components/PageHero";
import ProgramRecommender from "@/components/ProgramRecommender";
import { admissionsSteps, university } from "@/lib/siteData";

export const metadata = { title: "Admissions | KBNU" };

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions & Fees"
        title="Begin your journey at KBNU"
        body="From shortlisting a program to confirming your seat — here's how admission works, plus an AI tool to help you choose."
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="eyebrow text-gold-600 text-xs mb-2">Process</p>
        <h2 className="font-display text-3xl text-teal-800 mb-10">Five steps to admission</h2>
        <ol className="space-y-6">
          {admissionsSteps.map((s, i) => (
            <li key={s.title} className="flex gap-5">
              <span className="font-display text-2xl text-gold-500 w-10 shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="border-b border-teal-800/10 pb-6 flex-1">
                <p className="font-medium text-teal-800">{s.title}</p>
                <p className="text-sm text-ink/60 mt-1 leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 bg-teal-50 border border-teal-800/10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
          <div>
            <p className="font-medium text-teal-800">Have questions before applying?</p>
            <p className="text-sm text-ink/60 mt-1">
              Reach the admissions office directly at{" "}
              <a href={`mailto:${university.email}`} className="text-teal-700 underline">{university.email}</a>{" "}
              or {university.phone}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-teal-50/60 py-16" id="recommender">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="eyebrow text-gold-600 text-xs mb-2">AI Program Match</p>
            <h2 className="font-display text-3xl text-teal-800">Find the right program for you</h2>
          </div>
          <ProgramRecommender />
        </div>
      </section>
    </>
  );
}
