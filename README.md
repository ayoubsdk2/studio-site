# STUDIO NAME website

Next.js (App Router), TypeScript, Tailwind CSS.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Edit content

| What | Where |
| --- | --- |
| Brand name, email, description | `src/content/site.ts` |
| Portfolio projects | `src/content/projects.ts` |
| Services, process, reasons | `src/content/services.ts` |
| Colours and type | `src/app/globals.css` |
| Images and video | `public/work/` |

To add a film, put the file in `public/work/` and set `video` on the project. Set `concept: false`
only for work a client actually commissioned, and update the "concept" wording on the home and Work pages.

The portfolio images are original 3D renders made for this site (`art/render.py`). They are
placeholders for your own films. `art/build.sh` re-renders them (needs `pip install bpy pillow`).

## Contact form

The form does **not** deliver anything until email is configured. Until then it tells the visitor
the inquiry was not sent and offers a pre-filled email instead.

1. Create a [Resend](https://resend.com) account and verify your domain.
2. Create an API key.
3. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (your inbox) and `CONTACT_FROM_EMAIL`
   (an address on the verified domain) in `.env.local` and in Vercel.

A hidden honeypot field filters simple bots. Add rate limiting (for example a Vercel Firewall rule on
`/api/inquiry`) before heavy promotion.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. In Vercel choose **Add New → Project** and import the repository. The Next.js preset is detected.
3. Add the environment variables from `.env.example`.
4. Deploy. After connecting a domain, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Before launch

- Replace `STUDIO NAME` and `hello@yourstudio.com`.
- Set `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap and social cards use it).
- Add a privacy policy suited to your markets (the form collects personal data).
