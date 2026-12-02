// Lists everything still left to configure before launch. Run: npm run check-setup
import { existsSync, readFileSync } from "node:fs";

// Read .env.local / .env.production.local if present (Next.js does this itself at runtime).
for (const file of [".env.local", ".env.production.local", ".env"]) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const env = process.env;
const todo = [];
const ok = [];
const check = (pass, good, bad) => (pass ? ok.push(good) : todo.push(bad));

check(env.NEXT_PUBLIC_STUDIO_NAME && env.NEXT_PUBLIC_STUDIO_NAME !== "STUDIO NAME",
  "Studio name is set", "Studio name is still \"STUDIO NAME\" (set NEXT_PUBLIC_STUDIO_NAME, or edit src/content/site.ts). Search engines are blocked until this is changed.");
check(env.NEXT_PUBLIC_CONTACT_EMAIL && !/yourstudio\.com/.test(env.NEXT_PUBLIC_CONTACT_EMAIL),
  "Public contact email is set", "Public email is still hello@yourstudio.com (set NEXT_PUBLIC_CONTACT_EMAIL).");
check(env.NEXT_PUBLIC_SITE_URL && !/yourstudio\.com/.test(env.NEXT_PUBLIC_SITE_URL),
  "Site URL is set", "Site URL is not set (set NEXT_PUBLIC_SITE_URL to your domain, for canonical links and the sitemap).");
for (const k of ["RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"])
  check(env[k], `${k} is set`, `${k} is missing. The contact form cannot deliver email until all three are set.`);

const site = readFileSync("src/content/site.ts", "utf8");
if (/name: "STUDIO NAME"|PLACEHOLDER/.test(site)) ok.push("Defaults in src/content/site.ts can be overridden with the env vars above");

console.log("\nStill to do:");
console.log(todo.length ? todo.map((t) => `  - ${t}`).join("\n") : "  nothing");
console.log("\nDone:");
console.log(ok.map((t) => `  + ${t}`).join("\n") || "  nothing");
console.log("");
