# STUDIO NAME website

Cinematic advertising studio site. Next.js (App Router), TypeScript, Tailwind CSS.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
npm run check-setup          # lists every placeholder and missing setting
```

## 1. Brand name, email and domain

Set these in `.env.local` (and on Vercel under Settings > Environment Variables), or edit the defaults in
`src/content/site.ts`:

| Variable | Replaces |
| --- | --- |
| `NEXT_PUBLIC_STUDIO_NAME` | `STUDIO NAME` everywhere (logo, titles, footer, About copy, email subject) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@yourstudio.com` |
| `NEXT_PUBLIC_SITE_URL` | `https://www.yourstudio.com` (canonical links, sitemap, social cards) |

While the name is still `STUDIO NAME`, the site sends `noindex` and `robots.txt` blocks crawlers, so a placeholder
site cannot appear in search. Setting a real name lifts this automatically.

Environment variables are read at build time: redeploy after changing them.

## 2. Contact form (required before launch)

Until email is configured the form does **not** send anything. It tells the visitor "Your inquiry was not sent"
and keeps what they typed. Nothing is stored in a database.

1. Create a free account at [resend.com](https://resend.com).
2. **Domains > Add Domain**, enter your domain, and add the DNS records Resend shows. Wait until it says Verified.
   (Without a verified domain Resend can only send to your own account email.)
3. **API Keys > Create API Key** with "Sending access". Copy it.
4. In Vercel: **Settings > Environment Variables**, add for Production (and Preview if you want):
   - `RESEND_API_KEY` = the key
   - `CONTACT_TO_EMAIL` = the inbox that should receive inquiries
   - `CONTACT_FROM_EMAIL` = for example `STUDIO NAME <inquiries@yourdomain.com>` (a verified domain)
5. Redeploy, open `/contact`, submit a test inquiry and confirm it arrives. Replying goes to the visitor.

The key is read only in the server route `src/app/api/inquiry/route.ts` and never reaches the browser.
Protections built in: server-side validation, a hidden honeypot field, a 20 KB body limit, and 5 inquiries per
10 minutes per visitor. Serverless memory is not shared, so for stronger protection add a Vercel Firewall
rate-limit rule on `/api/inquiry`.

## 3. Portfolio and films

Projects live in `src/content/projects.ts`; images and video go in `public/work/` (see the README there).

```ts
film: { src: "/work/amber-hour.mp4", preview: "/work/amber-hour-loop.mp4", aspect: "16/9", runtime: "30 seconds" }
film: { embed: { provider: "vimeo", id: "123456789" } }   // or provider: "youtube"
```

- `src`: a full film with controls on the project page (any `.mp4` path or https URL).
- `embed`: Vimeo or YouTube; loads only after the visitor presses play.
- `preview`: a short silent loop that plays when a card is hovered (not for reduced-motion visitors).
- `aspect`: `16/9` (default), `9/16`, `1/1` or `21/9`. The cover image is used as the poster.
- Keep repo files under about 25 MB. Use Vimeo/YouTube or Vercel Blob for larger films.

Every project is currently a self-initiated concept (`concept: true`), shown with a visible label. Only set
`concept: false` for work a client really commissioned, and update the concept wording on the home, Work and footer.

The six concept stills are original 3D renders (`art/render.py`, needs `pip install bpy pillow`).
They are placeholders for your real films.

## 4. Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New > Project**, import the repository (Next.js is detected), add the variables above, Deploy.
3. Every push to `main` redeploys. Add your domain under Settings > Domains, set `NEXT_PUBLIC_SITE_URL` to it, redeploy.

## Before launch

- Run `npm run check-setup` until it reports nothing left to do.
- Add a privacy policy for your markets (the form collects names and emails).
- Replace the concept stills with real films when you have them.
