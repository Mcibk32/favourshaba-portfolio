# Favour Shaba — Portfolio

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS. Runs as a normal Node server on **Railway**
(`next build` then `next start`). A server is required for the contact form API (`/api/contact`).

## Run locally
    npm install
    cp .env.example .env.local      # fill in the contact-form values (optional for browsing)
    npm run dev                     # http://localhost:3000
    npm run typecheck
    npm run build && npm start      # production mode

## Where to edit content: `data/site.ts`
Name, email, LinkedIn, skills, services, projects, journey and `experience` all live there.
Empty strings and empty lists are hidden automatically. Nothing is invented: add only what is true.
- `experience`: formal roles, education, certifications (currently empty, so none are shown).
- `learning`: technologies you are currently learning (empty = block hidden).
- `skillsPendingVerification`: previously listed skills with no public code; NOT shown until you move them into `skillGroups`.
- `projects[].technologies`: only stacks you have verified. `projects[].github` / `liveUrl`: only links that exist.

## Contact form (server-side, no mailto)
`POST /api/contact` validates input, blocks spam (hidden honeypot field, minimum fill time, per-IP rate limit
of 5/hour, optional Cloudflare Turnstile) and sends the email through the **Resend** HTTP API. Keys stay on the server.

Variables (see `.env.example`):
| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY` | yes | Resend API key (server only) |
| `CONTACT_TO_EMAIL` | yes | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | yes | Sender on a domain verified in Resend, e.g. `Portfolio <noreply@favourshaba.dev>` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | no | Turnstile site key (public; set before the build) |
| `TURNSTILE_SECRET_KEY` | no | Turnstile secret (server only) |
| `ALLOWED_ORIGINS` | no | Comma-separated origins allowed to post, e.g. `https://www.favourshaba.dev` |

If the three required variables are missing the form shows a friendly error and no email is sent.

## Deploy on Railway (existing setup)
1. Push to GitHub (see below). Railway redeploys the connected service on each push to the tracked branch.
2. Railway → your service → **Variables**: add the variables above. Do not overwrite variables already in production.
3. Settings: build command `npm run build`, start command `npm start` (Railway detects both). Node 20+.
4. Settings → Networking: keep your existing custom domains. Add `www.favourshaba.dev` as the primary domain; the app already
   redirects the bare `favourshaba.dev` to `https://www.favourshaba.dev` (permanent), so only one version is indexed.
5. DNS is untouched by this project; use the records Railway shows for each domain.

## Resend setup (about 10 minutes, free tier)
1. Create an account at resend.com → Domains → add `favourshaba.dev` → add the DNS records it lists (SPF/DKIM) → Verify.
2. API Keys → create a key with "Sending access" → paste into Railway as `RESEND_API_KEY`.
3. Set `CONTACT_FROM_EMAIL` to an address on that domain and `CONTACT_TO_EMAIL` to where you read mail.

## Adding a project screenshot
See `SCREENSHOTS.md`. Real screenshots replace the labelled "UI Concept" images automatically once registered in `data/site.ts`.

## Git
    git add .
    git commit -m "Portfolio redesign"
    git push
