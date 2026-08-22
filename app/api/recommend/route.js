import Anthropic from "@anthropic-ai/sdk";
import { faculties } from "@/lib/siteData";

export const runtime = "nodejs";

const catalog = faculties
  .map((f) => `${f.name}: ${f.programs.join(", ")}`)
  .join("\n");

function fallbackMatch(interests) {
  // Simple keyword fallback so the feature still works with no API key set.
  const text = interests.toLowerCase();
  const rules = [
    { kws: ["biology", "medicine", "doctor", "health", "patient"], program: "MBBS — Faculty of Medical Sciences", reason: "Your interest in biology and health points toward clinical study and patient care." },
    { kws: ["nurse", "nursing", "care", "hospital"], program: "B.Sc. Nursing — Faculty of Nursing", reason: "Hands-on interest in patient care aligns well with KBNU's nursing programs." },
    { kws: ["code", "computer", "software", "math", "build", "engineer", "electronics"], program: "B.E. / B.Tech — Faculty of Engineering and Technology", reason: "A liking for building and problem-solving fits engineering disciplines closely." },
    { kws: ["law", "justice", "argue", "debate", "rights"], program: "BA LLB (Hons) — Faculty of Law", reason: "An interest in justice and argumentation suits legal study well." },
    { kws: ["teach", "children", "school", "education"], program: "B.Ed — Faculty of Education", reason: "A pull toward teaching maps directly onto KBNU's education programs." },
    { kws: ["business", "money", "finance", "management", "entrepreneur"], program: "BBA / B.Com — Faculty of Commerce & Management", reason: "Interest in business and finance suits commerce and management study." },
    { kws: ["write", "history", "society", "media", "art", "literature"], program: "B.A. — Faculty of Arts, Humanities & Social Sciences", reason: "A humanities inclination fits arts and social science programs well." },
    { kws: ["language", "arabic", "urdu", "linguistics"], program: "B.A. Languages — Faculty of Languages", reason: "An interest in language and linguistics matches this faculty directly." },
  ];
  const matches = rules
    .filter((r) => r.kws.some((k) => text.includes(k)))
    .slice(0, 3)
    .map((r) => ({ program: r.program, reason: r.reason }));

  if (matches.length === 0) {
    matches.push({
      program: "Faculty of Sciences — B.Sc.",
      reason: "A broad-based science foundation is a strong starting point while you narrow your interests.",
    });
  }
  return { matches, note: "Showing keyword-based matches (AI assistant is not configured)." };
}

export async function POST(req) {
  const { interests, stream, level } = await req.json();

  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(fallbackMatch(interests || ""));
  }

  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const prompt = `You are KBNU's admissions program-matching assistant for Khaja Bandanawaz University, Kalaburagi.
Here is the real catalog of faculties and programs:
${catalog}

A prospective student says:
- Interests: ${interests}
- Current stream/background: ${stream}
- Level applying for: ${level}

Suggest exactly 3 programs from the catalog above (never invent programs outside it) that best fit this student.
Respond ONLY with valid JSON, no markdown fences, no preamble, in this exact shape:
{"matches":[{"program":"<program name — faculty>","reason":"<one short sentence, specific to this student>"}]}`;

    const msg = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 600,
      messages: [{ role: "user", content: prompt }],
    });

    const textBlock = msg.content.find((b) => b.type === "text");
    const cleaned = (textBlock?.text || "").replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    return Response.json(parsed);
  } catch (err) {
    return Response.json(fallbackMatch(interests || ""));
  }
}
