import GeoPattern from "@/components/GeoPattern";

export default function PageHero({ eyebrow, title, body }) {
  return (
    <section className="relative bg-[#062A27] text-parchment overflow-hidden border-b border-gold-500/20">
      <GeoPattern className="absolute inset-0 opacity-[0.08]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#062A27]/40 via-transparent to-[#062A27]" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-20 text-center">
        {eyebrow && (
          <div className="inline-block px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-mono uppercase tracking-widest mb-4">
            {eyebrow}
          </div>
        )}
        <h1 className="font-display font-bold text-4xl sm:text-6xl text-parchment leading-tight tracking-tight drop-shadow-md">
          {title}
        </h1>
        {body && (
          <p className="mt-5 text-parchment/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            {body}
          </p>
        )}
      </div>
    </section>
  );
}
