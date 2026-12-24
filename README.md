# Farid Hawlader — Portfolio & Services Website

Professional static website for Farid Hawlader (X: @Farid_Hawlader1).
Plain HTML/CSS/JS — no build step, no paid services.

## Contents
- `index.html` — home: hero, animated stats, services, demo previews, pricing, process, FAQ, contact CTA
- `demos/` — 12 complete demo websites (restaurant, coffee shop, gym, salon, dental clinic, real estate, fashion store, hotel, law firm, coaching, bakery, photography)
- `landing/` — 8 landing page demos (app, ebook, webinar, product, online course, SaaS, fitness challenge, local service)
- `services/` — web design, translation (50 languages listed), voiceover, social media management (weekly/monthly)
- `assets/style.css`, `assets/main.js` — shared design + animation system
  (hero entrance, scroll-reveal stagger, 3D tilt cards, parallax gradient hero,
  animated counters; respects `prefers-reduced-motion`)

All demo pages are clearly labelled "Demo". No fake testimonials, stats or client logos.
Contact is X DM only: https://x.com/Farid_Hawlader1

## Deploy: GitHub → Cloudflare Pages (free)
1. Create a GitHub repository (e.g. `farid-hawlader-website`) and push this folder's contents to it.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → select the repo.
3. Framework preset: **None**. Build command: *(leave empty)*. Build output directory: `/` (root).
4. Deploy. Every future `git push` auto-deploys.
5. Add the resulting `*.pages.dev` URL to the X profile website field.

## Local preview
```bash
cd farid-hawlader-website
python3 -m http.server 8000
# open http://localhost:8000
```
