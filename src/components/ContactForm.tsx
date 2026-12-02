"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { LoaderCircle } from "lucide-react";
import { site } from "@/content/site";
import { budgets, contactMethods, fields, labels, projectTypes, validate, type Field, type Inquiry } from "@/lib/inquiry";

const empty = Object.fromEntries(fields.map((f) => [f, ""])) as Inquiry;
type Status = "idle" | "sending" | "sent" | "not_configured" | "rate_limited" | "failed";

const options: Partial<Record<Field, string[]>> = { projectType: projectTypes, budget: budgets, contactMethod: contactMethods };
const autoComplete: Partial<Record<Field, string>> = { name: "name", email: "email", company: "organization", link: "url" };

export default function ContactForm() {
  const [data, setData] = useState<Inquiry>(empty);
  const [errors, setErrors] = useState<Partial<Inquiry>>({});
  const [status, setStatus] = useState<Status>("idle");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (status === "sent") done.current?.focus(); }, [status]);

  const showErrors = (found: Partial<Inquiry>) => {
    setErrors(found);
    const first = fields.find((f) => found[f]);
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(data);
    showErrors(found);
    if (Object.keys(found).length) return setStatus("idle");

    setStatus("sending");
    try {
      const trap = new FormData(event.currentTarget).get("website_confirm");
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website_confirm: trap }),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await res.json().catch(() => ({}));
      if (res.ok && result.ok) {
        setStatus("sent");
        setData(empty);
      } else if (result.code === "invalid") {
        setStatus("idle");
        showErrors(result.errors);
      } else setStatus(result.code === "not_configured" || result.code === "rate_limited" ? result.code : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Project inquiry: ${data.company}`)}&body=${encodeURIComponent(
    fields.map((f) => `${labels[f]}: ${data[f]}`).join("\n"),
  )}`;

  if (status === "sent")
    return (
      <div role="status" className="page-enter border border-gold/50 p-8 md:p-12">
        <h2 ref={done} tabIndex={-1} className="text-3xl outline-none">Inquiry sent</h2>
        <p className="mt-4 text-ash">Thank you. We have your project details and will reply using your preferred contact method.</p>
        <button type="button" className="btn btn-line mt-8" onClick={() => setStatus("idle")}>Send another inquiry</button>
      </div>
    );

  const control = (field: Field) => {
    const props = {
      id: field,
      name: field,
      value: data[field],
      className: "field",
      "aria-invalid": !!errors[field],
      "aria-describedby": errors[field] ? `${field}-error` : undefined,
      required: field !== "link",
      onChange: (e: { target: { value: string } }) => {
        setData((d) => ({ ...d, [field]: e.target.value }));
        setErrors((x) => ({ ...x, [field]: undefined }));
      },
    };
    if (options[field])
      return (
        <select {...props}>
          <option value="">Choose one</option>
          {options[field].map((o) => <option key={o}>{o}</option>)}
        </select>
      );
    if (field === "description") return <textarea {...props} rows={5} maxLength={4000} />;
    return <input {...props} type={field === "email" ? "email" : "text"} autoComplete={autoComplete[field]} maxLength={200} />;
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
      {fields.map((field) => (
        <div key={field} className={field === "description" ? "sm:col-span-2" : ""}>
          <label htmlFor={field} className="block text-sm text-ash">
            {labels[field]}{field === "link" && " (optional)"}
          </label>
          {control(field)}
          {errors[field] && <p id={`${field}-error`} className="mt-2 text-sm text-[#e58b78]">{errors[field]}</p>}
        </div>
      ))}

      <div aria-hidden className="absolute -left-[9999px]">
        <label>Leave this empty<input type="text" name="website_confirm" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="sm:col-span-2">
        <div role="alert">
          {(status === "failed" || status === "not_configured" || status === "rate_limited") && (
            <p className="mb-6 border-l-2 border-[#e58b78] pl-4">
              {status === "not_configured" && "Your inquiry was not sent: online delivery is not set up yet."}
              {status === "rate_limited" && "Your inquiry was not sent: too many inquiries from this connection. Try again in a few minutes."}
              {status === "failed" && "Your inquiry was not sent. Check your connection and try again."}{" "}
              Your details are still in the form
              {site.placeholder.email ? "." : <>, or you can <a className="link" href={mailto}>send them by email</a>.</>}
            </p>
          )}
        </div>
        <button type="submit" className="btn btn-solid w-full sm:w-auto" disabled={status === "sending"}>
          {status === "sending" && <LoaderCircle aria-hidden className="size-4 animate-spin" />}
          {status === "sending" ? "Sending inquiry" : "Send inquiry"}
        </button>
        <p className="mt-4 text-sm text-ash">We use these details only to reply to your inquiry.</p>
      </div>
    </form>
  );
}
