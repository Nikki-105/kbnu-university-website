"use client";

const PARTNERS = [
  { name: "Khaja Bandanawaz Teaching Hospital", category: "Medical Clinical Center" },
  { name: "UGC Recognized", category: "Govt. Accreditation" },
  { name: "Act No. 18 of Karnataka State", category: "Legislative Charter" },
  { name: "50+ Academic Programs", category: "UG / PG / PhD" },
  { name: "Top Regional Placements", category: "Industry Network" },
  { name: "56,676 m² Green Campus", category: "Kalaburagi Landmark" },
  { name: "Minority Status Rights", category: "National Commission" },
];

export default function PlacementTicker() {
  return (
    <div className="bg-[#041D1B] border-y border-gold-500/20 py-4 overflow-hidden relative">
      <div className="flex animate-marquee space-x-8 whitespace-nowrap">
        {[...PARTNERS, ...PARTNERS].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center space-x-3 px-4 py-1 rounded-full bg-white/5 border border-gold-500/15"
          >
            <span className="h-2 w-2 rounded-full bg-[#F6C453] animate-ping" />
            <span className="font-display font-medium text-parchment text-sm tracking-wide">
              {item.name}
            </span>
            <span className="text-[10px] text-gold-400/70 font-mono uppercase tracking-wider">
              • {item.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
