import PageHero from "@/components/PageHero";
import { university } from "@/lib/siteData";

export const metadata = { title: "About | KBNU" };

const governance = [
  { role: "Visitor", note: "Governor of Karnataka, per the university's founding act" },
  { role: "Chancellor", note: "Presides over the university's overall vision" },
  { role: "Vice Chancellor", note: "Chief academic and executive officer" },
  { role: "Pro Vice Chancellor", note: "Supports academic administration" },
  { role: "Registrar", note: "Oversees administrative operations" },
  { role: "Finance Officer", note: "Manages university finances" },
  { role: "Controller of Examinations", note: "Oversees examinations and results" },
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
        eyebrow="Since 2018"
        title="About Khaja Bandanawaz University"
        body="A religious minority university established by Act No. 18 of the Karnataka State Legislature, carrying forward a legacy of learning rooted in Kalaburagi's Deccani heritage."
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div>
            <p className="eyebrow text-gold-600 text-xs mb-3">Our Purpose</p>
            <h2 className="font-display text-3xl text-teal-800 mb-4">Educating Humanity</h2>
            <p className="text-ink/70 leading-relaxed">
              KBNU is a research-oriented university dedicated to the
              betterment of humanity — building capable professionals across
              Medicine, Engineering, Nursing, Law, Education, Management and
              the Sciences, while pairing rigorous coursework with
              sustainability, confidence-building, skill development and
              physical fitness.
            </p>
            <p className="text-ink/70 leading-relaxed mt-4">
              The university takes its name from Hazrat Khaja Bandanawaz
              Gesudaraz, the revered Sufi scholar of Kalaburagi, whose legacy
              of learning and service continues to inform the institution's
              mission today.
            </p>
          </div>
          <div className="bg-white/70 border border-teal-800/10 rounded-2xl p-6">
            <p className="eyebrow text-gold-600 text-xs mb-4">At a glance</p>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-teal-800/10 pb-2">
                <dt className="text-ink/55">Founded</dt>
                <dd className="font-medium text-teal-800">{university.founded}</dd>
              </div>
              <div className="flex justify-between border-b border-teal-800/10 pb-2">
                <dt className="text-ink/55">Status</dt>
                <dd className="font-medium text-teal-800 text-right max-w-[60%]">{university.status}</dd>
              </div>
              <div className="flex justify-between border-b border-teal-800/10 pb-2">
                <dt className="text-ink/55">Location</dt>
                <dd className="font-medium text-teal-800 text-right max-w-[60%]">{university.city}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-ink/55">Campus area</dt>
                <dd className="font-medium text-teal-800">56,676.57 m²</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-teal-50/60 py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-gold-600 text-xs mb-2">Governance</p>
          <h2 className="font-display text-3xl text-teal-800 mb-8">Administration & leadership</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {governance.map((g) => (
              <div key={g.role} className="bg-white rounded-xl border border-teal-800/10 p-4">
                <p className="font-medium text-teal-800">{g.role}</p>
                <p className="text-sm text-ink/55 mt-1">{g.note}</p>
              </div>
            ))}
          </div>
          <p className="eyebrow text-gold-600 text-xs mt-10 mb-4">Statutory bodies</p>
          <div className="flex flex-wrap gap-2">
            {bodies.map((b) => (
              <span key={b} className="text-sm bg-white border border-teal-800/15 rounded-full px-4 py-1.5 text-teal-800">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
