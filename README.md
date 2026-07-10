# Dar Anbar | دار عنبر

A bilingual (Arabic-first / English), RTL-aware digital flagship for a Saudi
oud & perfume house. Statically generated, self-hosted fonts, heavy on
scroll-driven motion.

## Stack

- **Next.js 16** (App Router, Turbopack, React 19) — every route is **SSG**
- **next-intl v4** — `/[locale]/` routing (`ar` default, `en`); locale handling in `src/proxy.ts`
- **Tailwind CSS v4** — CSS-first tokens in `src/app/globals.css` (`@theme`)
- **GSAP 3** (+ ScrollTrigger, SplitText, DrawSVG, ScrambleText, MotionPath) via `@gsap/react`
- **Lenis** — smooth scroll on non-touch; `ScrollTrigger.normalizeScroll` on touch
- **Three.js** — hero smoke shader (dynamic `ssr:false`, mounted after LCP)
- **Self-hosted fonts** — subsetted WOFF2 (`next/font/local`), no Google Fonts network hop

## Develop

```bash
pnpm install
pnpm dev      # http://localhost:3000  → redirects to /ar
pnpm build
pnpm lint
```

## Environment

Copy `.env.example` → `.env` (or set in your host) and set your production origin.
It drives all SEO absolute URLs (canonical, hreflang, OpenGraph, sitemap, JSON-LD):

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Deploy

SSG output — deploys to any Node host or **Vercel** (zero config: import the repo,
set `NEXT_PUBLIC_SITE_URL`, deploy). `robots.txt` and `sitemap.xml` are generated
from `src/app/robots.ts` and `src/app/sitemap.ts`.

## SEO

Per-locale metadata (`src/app/[locale]/layout.tsx`): title template, description,
keywords, OpenGraph + Twitter cards, `hreflang` alternates (`ar` / `en` / `x-default`),
canonical, robots, and Organization JSON-LD. OG image: `public/products/hero-bottle1.png`.

## Performance

- All routes prerendered (SSG); no client data fetching.
- Fonts: subsetted WOFF2, weights 400/500 only, display fonts preloaded.
- Scene images: pre-converted small WebP, served unoptimized to skip the image optimizer.
- Only `transform` / `opacity` / `clip-path` / shader uniforms animate.
- Full `prefers-reduced-motion` path (Lenis off, pins/scrubs → instant reveals).
- The pinned horizontal Gallery is the main GPU cost (7 full-res WebP textures composited across a multi-screen pin). Its pin uses `anticipatePin`; the following Notes section keeps simultaneous work low (no blur layer, reveals are one-shot not per-frame scrub) so the un-pin boundary stays smooth.

## RTL / bilingual conventions

- Logical properties + `text-align: start`; `--dir: 1 | -1` on `<html>` feeds GSAP.
- Direction-dependent motion (clip reveals, underline origins, arrows, gallery) mirrors by locale/`dir`.
- Any element driven by `translateX` sits in a `dir="ltr"` box; reading direction is encoded in the animation.
- Arabic animated by word/mask only, never per-character (cursive joining). Latin digits in both locales.
- Scroll reveals are **translate-only**, never gated solely on `opacity`. A `containerAnimation`/`ScrollTrigger` that misfires in RTL must never leave content stuck invisible — worst case it sits a few px off, always shown.

## Structure

```
src/
  app/[locale]/   layout (root <html dir lang>, metadata) + page (composes sections)
  app/            robots.ts · sitemap.ts
  i18n/           routing · navigation · request
  proxy.ts        next-intl locale middleware
  lib/            fonts.ts (next/font/local) · fonts/*.woff2 · gsap.ts · site.ts
  hooks/          useReveal · useParallax · useHeroMotion · useCollectionRowMotion · useHeroCanvas
  components/
    providers/    SmoothScrollProvider
    layout/       Header · LocaleSwitcher · ScrollProgress
    sections/     Hero · HeroSmoke · SmokeCanvas · Marquee · Manifesto · Collections(+Row) ·
                  Gallery(+Panel) · Notes · QuoteBand · Craft(+Card) · Heritage · Featured · Footer(+Column)
    ui/           Wordmark · SplitReveal · Reveal · AppImage · Embers · AmbientGlow · Magnetic · icons/
messages/         ar.json · en.json
```
