# Favour Shaba — Portfolio

Next.js (static export) + React + TypeScript + Tailwind CSS + Lucide. Free to host on Cloudflare Pages.

## Run locally
```
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # writes the static site to ./out
```

## Edit your details (one file: `data/site.ts`)
- `email` — **required**: add your real address. Until then the contact form is disabled and says so.
- `linkedin` — add your URL; LinkedIn links stay hidden while empty.
- `showAvailability` / `availabilityText` — hero badge.
- `skillGroups`, `services`, `process`, `whyMe` — content lists.

## Add or update a project (`projects` in `data/site.ts`)
1. Copy an existing entry and give it a unique `slug`.
2. Fill `technologies` only with tools you actually used (empty = hidden, focus tags show instead).
3. Set `status` honestly: `Concept`, `In development`, `Completed` or `Private`.
4. Add `github`, `liveUrl`, `caseStudyUrl` only if they exist. Empty links are hidden.
5. Interface previews: see `SCREENSHOTS.md`. Each shot is a labelled **UI Concept** until its real screenshot exists; add the file to `public/projects/<slug>/<shot-id>.webp` and add `'<slug>/<shot-id>'` to the `available` set in `data/site.ts`.
6. Every project also gets its own page at `/projects/<slug>/` (static, included in the sitemap).

## Deploy to GitHub
```
git add . && git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/Mcibk32/<repo-name>.git
git push -u origin main
```

## Cloudflare Pages (free)
1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
2. Framework preset: Next.js (Static HTML Export). Build command: `npx next build`. Output directory: `out`.
3. Environment variable (if asked): `NODE_VERSION` = `22`.
4. Deploy. Then Custom domains → add `favourshaba.dev`.

## GoDaddy DNS for favourshaba.dev
Easiest: Cloudflare gives you two nameservers when you add the domain.
1. Cloudflare → Add a site → `favourshaba.dev` → Free plan.
2. GoDaddy → My Products → Domain → DNS → Nameservers → Change → Enter my own nameservers → paste Cloudflare's two.
3. Wait for propagation (minutes to a few hours). Cloudflare Pages then issues HTTPS automatically.
Alternative without moving nameservers: add a CNAME `www` → `<project>.pages.dev` at GoDaddy; the bare domain needs Cloudflare nameservers.

## Contact form setup (hosted form, no email app needed)
The form uses [Web3Forms](https://web3forms.com) and optional [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/). Until the keys exist, it falls back to opening the visitor's email app.
1. Web3Forms: create a free access key for `contactme@favourshaba.dev` (the address that receives enquiries) and confirm the email they send.
2. Turnstile (recommended): in the Cloudflare dashboard create a Turnstile widget for `www.favourshaba.dev`. Copy the **site key**. Put the **secret key** into your Web3Forms form settings, where their documentation describes Turnstile verification. Check their current docs, as this depends on their service.
3. In Cloudflare (your Worker's build variables), add `NEXT_PUBLIC_WEB3FORMS_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. For local testing copy `.env.example` to `.env.local`. Both values are public by design; never put a secret key in the repo.
4. Rebuild. A static site reads these values at build time, so a new build is needed after any change.

## Domain
The canonical domain is `https://www.favourshaba.dev` (metadata, sitemap, Open Graph, structured data). Redirecting the bare `favourshaba.dev` to `www` is a Cloudflare dashboard setting (a Redirect Rule, with the bare domain's DNS record proxied) and cannot be set from this repo. Test it with a non-production check before relying on it.

## Preview deploys
`wrangler.jsonc` now has an empty `"previews": {}` block, which `wrangler preview` requires. Nothing else in the Worker setup changed.

## Review locally
`npm ci && npm run typecheck && npm run build && npx serve out` then open http://localhost:3000, check `/`, `/projects/<slug>/` for all four projects, the enlarge viewer, the contact form and narrow (375px) widths.
