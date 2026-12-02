import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { fields, labels, validate, type Inquiry } from "@/lib/inquiry";

const fail = (status: number, code: string, errors?: object) => NextResponse.json({ ok: false, code, errors }, { status });

// Best-effort limit per visitor: 5 inquiries per 10 minutes. Serverless instances do not share memory,
// so also add a Vercel Firewall rate-limit rule on /api/inquiry for strong protection.
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 5;
const recent = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) return true;
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return false;
}

/** Sends inquiries by email through Resend. Answers "not_configured" until the three env vars exist. */
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) return fail(415, "bad_request");
  const raw = await request.text();
  if (raw.length > 20_000) return fail(413, "bad_request");
  let body: Record<string, unknown> | null = null;
  try { body = JSON.parse(raw); } catch { /* handled below */ }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400, "bad_request");
  // Honeypot: real visitors never see this field.
  if (body.website_confirm) return fail(400, "bad_request");

  const data = Object.fromEntries(fields.map((k) => [k, typeof body[k] === "string" ? body[k] : ""])) as Inquiry;
  const errors = validate(data);
  if (Object.keys(errors).length) return fail(422, "invalid", errors);

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return fail(503, "not_configured");

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return fail(429, "rate_limited");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((a) => a.trim()).filter(Boolean),
        reply_to: data.email.trim(),
        subject: `${site.name} inquiry: ${data.company.replace(/\s+/g, " ").trim().slice(0, 80)}`,
        text: fields.map((k) => `${labels[k]}: ${data[k].trim() || "-"}`).join("\n\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Resend rejected the inquiry email:", res.status, await res.text().catch(() => ""));
      return fail(502, "send_failed");
    }
  } catch (error) {
    console.error("Inquiry email failed:", error);
    return fail(502, "send_failed");
  }
  return NextResponse.json({ ok: true });
}
