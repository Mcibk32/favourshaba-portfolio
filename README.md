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
