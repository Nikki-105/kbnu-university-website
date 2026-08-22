import Anthropic from "@anthropic-ai/sdk";
import { university, faculties, admissionsSteps, studentLife } from "@/lib/siteData";

export const runtime = "nodejs";

const SYSTEM_PROMPT = `You are the official AI assistant for ${university.name} (${university.shortName}), a ${university.status.toLowerCase()} in ${university.city}, founded in ${university.founded}. Tagline: "${university.tagline}".

Ground every answer in this real information. If asked something you don't have data for, say so plainly and suggest contacting admissions at ${university.email} or ${university.phone} rather than inventing details (e.g. never invent exact fee amounts, cutoff ranks, or dates).

Faculties and programs:
${faculties.map((f) => `- ${f.name}: ${f.programs.join(", ")}`).join("\n")}

Admissions process (general steps):
${admissionsSteps.map((s, i) => `${i + 1}. ${s.title} — ${s.body}`).join("\n")}

Student life:
${studentLife.map((s) => `- ${s.title}: ${s.body}`).join("\n")}

Tone: warm, concise, helpful — like a knowledgeable senior student-affairs officer. Keep replies to 2-4 short sentences unless the person asks for detail. Never discuss topics unrelated to KBNU, higher education, or student life; politely redirect back to how you can help with KBNU.`;

function fallbackReply(lastUserMessage) {
  const text = (lastUserMessage || "").toLowerCase();
  if (text.includes("fee") || text.includes("cost")) {
    return `Fee structures vary by program and are published on the Admissions & Fees page. For exact figures, please reach out to ${university.email} or ${university.phone}.`;
  }
  if (text.includes("hostel") || text.includes("accommodation")) {
    return "KBNU offers separate, furnished hostel blocks for men and women with dining halls and study rooms. See the Student Life page for details.";
  }
  if (text.includes("mbbs") || text.includes("medic")) {
    return "MBBS is offered through the Faculty of Medical Sciences with training in KBNU's own teaching hospital. Check the Admissions page for the current process and eligibility.";
  }
  return `I can help with programs, admissions, fees, and campus life at ${university.shortName}. For anything I can't answer directly, please contact ${university.email} or ${university.phone}. (Note: the full AI assistant isn't connected yet — this is a limited offline reply.)`;
}

export async function POST(req) {
  const { messages } = await req.json();
  const lastUser = [...(messages || [])].reverse().find((m) => m.role === "user")?.content;

  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json({ reply: fallbackReply(lastUser) });
  }

  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const trimmed = (messages || []).slice(-12).map((m) => ({
      role: m.role === "assistant" ? "assistant" : "user",
      content: m.content,
    }));

    const msg = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 400,
      system: SYSTEM_PROMPT,
      messages: trimmed,
    });

    const textBlock = msg.content.find((b) => b.type === "text");
    return Response.json({ reply: textBlock?.text || fallbackReply(lastUser) });
  } catch (err) {
    return Response.json({ reply: fallbackReply(lastUser) });
  }
}
