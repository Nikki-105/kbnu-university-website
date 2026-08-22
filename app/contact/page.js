import PageHero from "@/components/PageHero";
import { university } from "@/lib/siteData";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | KBNU" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="We'd love to hear from you"
        title="Contact KBNU"
        body="Reach the admissions office, ask a question, or find your way to campus."
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <p className="eyebrow text-gold-600 text-xs mb-3">Campus</p>
          <div className="space-y-4 text-sm">
            <p className="text-ink/70">{university.address}</p>
            <a href={`tel:${university.phone}`} className="block text-teal-700 hover:text-gold-600 font-medium">
              {university.phone}
            </a>
            <a href={`mailto:${university.email}`} className="block text-teal-700 hover:text-gold-600 font-medium">
              {university.email}
            </a>
          </div>
          <div className="mt-6 rounded-2xl overflow-hidden border border-teal-800/10 h-64">
            <iframe
              title="KBNU campus map"
              className="w-full h-full"
              loading="lazy"
              src="https://www.google.com/maps?q=Khaja+Bandanawaz+University+Kalaburagi&output=embed"
            />
          </div>
        </div>
        <div>
          <p className="eyebrow text-gold-600 text-xs mb-3">Send a message</p>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
