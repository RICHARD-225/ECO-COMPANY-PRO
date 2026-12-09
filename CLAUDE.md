# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Corporate site for **ECO-COMPANY SARL** (engineering & construction company, Bouaké, Côte d'Ivoire). All UI copy is in **French**. Stack: Vite 8 + React 19 + TypeScript 7 (strict) + Tailwind CSS v4 + React Router 7 + GSAP 3.15 (ScrollTrigger, SplitText, Flip) + Lenis + Lucide.

## Commands

```bash
npm run dev        # dev server
npm run build      # tsc --noEmit + vite build → dist/
npm run preview    # serve dist/
npm run typecheck  # tsc --noEmit
npm run images     # regenerate optimised media + src/content/media-manifest.json (needs ffmpeg on PATH)
node scripts/optimize-images.mjs --skip-video   # images only
```

There is no test runner or linter configured; `npm run build` (type check + bundle) is the gate.

## Content rules (client requirements — do not violate)

- **Never invent facts** about the company: no founding date, founder, history, statistics, clients, project locations or years. Only `src/content/site.ts` holds official contact data.
- Every visual carries its **nature** (`photo-chantier`, `photo-equipe`, `rendu-3d`, `plan`) and shows it via `<MediaLabel>`. A 3D render or plan must never be presented as a built project.
- Project fields `location`, `year`, `client` in `src/content/projects.ts` stay `undefined` until confirmed by the client; the UI hides them when absent.
- The hero video is a **stock/illustrative** sequence; it must keep the visible "Vidéo d'illustration" caption.
- Source photo `03-presentation-plan-construction-evenement.jpg` (third-party "GROUPE EICG" branding) is deliberately excluded.
- Current photos are **provisional** (low-res, from social media, some watermarked). Expect them to be replaced.
- The logo (`LogoMark` in `src/components/ui/Logo.tsx`, `public/favicon.svg`) is a provisional design.
- The contact form must **never fake a successful send**: without `VITE_WEB3FORMS_ACCESS_KEY` it validates, then offers prefilled email / WhatsApp links.
- French typography: use a non-breaking space (U+00A0) before `: ? ! ;` and inside `« »` in copy — but never inside code expressions (ternaries).

## Architecture

**Content layer (`src/content/`)** is the single source of truth; pages render from it.
- `site.ts` — company identity, phones, WhatsApp (07 08 07 07 96), navigation, maps URLs.
- `services.ts` — the 5 service domains (ids double as `/services#<id>` anchors and as `?objet=<id>` contact-form presets), complementary missions, values.
- `projects.ts` — gallery items for `/realisations` (category, media id, linked service id, `featured` = 2-column tile).
- `media.ts` + `media-manifest.json` — `MediaId` is derived from the generated manifest; `getMedia(id)` merges manifest data (sizes, AVIF/WebP variants, blur placeholder) with alt text and nature. Adding an image = add it to `IMAGES` in `scripts/optimize-images.mjs`, run `npm run images`, then add its entry to `meta` in `media.ts` (TypeScript enforces completeness).

**Media pipeline**: originals live untouched in `ECO_COMPANY_ASSETS_ORGANISES/` (never modify or delete). The script writes renamed, optimised files to `public/assets/eco-company/{equipe,chantiers,conception,plans,video}/` — it never upscales. Always render images through `<ResponsiveImage id sizes>`.

**Animation system** — declarative `data-*` attributes, wired per page by `usePageAnimations(rootRef)` (`src/animation/usePageAnimations.ts`): `data-split` (SplitText line reveal), `data-reveal` (batched fade-up), `data-reveal-image` (clip reveal), `data-parallax="n"`, `data-draw`, `data-delay`. Every page component must create a root ref and call this hook, or its `data-*` elements won't animate. All motion is registered under `gsap.matchMedia(MOTION_OK)`, so with `prefers-reduced-motion` content is simply static and visible — keep it that way (never hide content in CSS waiting for JS).
- Don't put `data-reveal` on containers animated by GSAP Flip (the projects grid) — it leaves items hidden.
- Elements present on first paint get an extra delay so they animate after the route curtain.

**Routing & scroll (`src/app/RootLayout.tsx`)**: `RouteTransition` plays a navy curtain on pathname change, resets scroll, then — only after `ScrollTrigger.refresh()` — scrolls to the URL hash (a refresh during a Lenis scroll interrupts it). Same-page hash changes just scroll. Anchor offsets are defined **in CSS only**: `scroll-padding-top` on `html` (fixed header) + `scroll-margin-top` on sections (e.g. `scroll-mt-14` for the sticky services sub-nav). Lenis and native scrolling both honour them — don't pass manual offsets.

**Lenis** (`src/animation/SmoothScroll.tsx`) is driven by the GSAP ticker; get it with `useLenis()` (null under reduced motion). Modal `<dialog>`s (mobile menu, project sheet) call `lenis.stop()/start()`; scrollable content inside them needs `data-lenis-prevent`.

**SEO**: `useSeo(title, description)` per page updates the single `<title>`/meta description; static OG tags and `GeneralContractor` JSON-LD live in `index.html`. SPA fallbacks: `public/_redirects` (Netlify) and `vercel.json`.

**Styling**: design tokens are in `@theme` in `src/styles/index.css` (`navy-*`, `leaf-*` green, `ember-500` orange accent, `mist-*` greys, `font-display` Source Serif 4, `font-sans` Inter) plus custom utilities `container-site`, `bg-blueprint`, `bg-blueprint-light`. Gotcha: `buttonClasses()` includes `inline-flex`, which beats a `hidden` passed in `className` — wrap the button in a responsive element instead.
