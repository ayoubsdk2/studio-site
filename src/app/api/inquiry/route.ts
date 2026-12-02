import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { fields, labels, validate, type Inquiry } from "@/lib/inquiry";

const fail = (status: number, code: string, errors?: object) => NextResponse.json({ ok: false, code, errors }, { status });

/** Sends inquiries by email through Resend. Reports "not_configured" until the env vars exist. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail(400, "bad_request");
  // Honeypot: real visitors never see this field.
  if (body.website_confirm) return fail(400, "bad_request");

  const data = Object.fromEntries(fields.map((k) => [k, typeof body[k] === "string" ? body[k] : ""])) as Inquiry;
  const errors = validate(data);
  if (Object.keys(errors).length) return fail(422, "invalid", errors);

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return fail(503, "not_configured");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: data.email.trim(),
        subject: `${site.name} inquiry: ${data.company.replace(/\s+/g, " ").trim()}`,
        text: fields.map((k) => `${labels[k]}: ${data[k].trim() || "-"}`).join("\n\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Resend rejected the inquiry email:", res.status);
      return fail(502, "send_failed");
    }
  } catch (error) {
    console.error("Inquiry email failed:", error);
    return fail(502, "send_failed");
  }
  return NextResponse.json({ ok: true });
}
