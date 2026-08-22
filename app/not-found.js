import Link from "next/link";
import GeoPattern from "@/components/GeoPattern";

export default function NotFound() {
  return (
    <section className="relative bg-teal-800 overflow-hidden min-h-[70vh] flex items-center">
      <GeoPattern className="absolute inset-0" opacity={0.12} />
      <div className="relative max-w-xl mx-auto px-4 text-center py-20">
        <p className="font-display text-gold-400 text-6xl mb-4">404</p>
        <h1 className="font-display text-parchment text-2xl sm:text-3xl">
          This page hasn't been written yet
        </h1>
        <p className="text-parchment/65 mt-3 text-sm">
          The page you're looking for doesn't exist. Try the AI assistant in
          the corner, or head back home.
        </p>
        <Link
          href="/"
          className="inline-block mt-8 bg-gold-500 hover:bg-gold-600 text-teal-900 font-semibold px-6 py-3 rounded-full text-sm"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
