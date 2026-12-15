# Basshai (`vibe-hai`) — Shareable Animated Meme & Dynamic OG Card App

Basshai is a **Next.js 16** web application deployed on **Cloudflare Workers** via **OpenNext** (`@opennextjs/cloudflare`) that lets users pick animated Lottie templates, customize captions, generate short shareable links (`/view/[slug]`), and automatically render personalized `1200x630` Open Graph preview images with **Satori** (`next/og`) for WhatsApp and social sharing.

---

## Features

- **Curated Lottie Templates:** Interactive animated templates (Funny, Birthday, Love, and more) rendered with `@lottiefiles/dotlottie-web`.
- **One-Tap Custom Links:** Generates short 8-character slugs via `nanoid` (`POST /api/create`) for instant sharing.
- **Dynamic OG Image Rendering:** Generates custom `1200x630` Open Graph preview cards at `/api/og/[slug]` using `ImageResponse` + Satori so shared WhatsApp links show personalized name, message, and mood badges.
- **Edge Deployment on Cloudflare Workers:** Configured with `open-next.config.ts` and `wrangler.jsonc` for Wrangler 4 deployment with static asset bindings.

---

## Tech Stack

- **Framework:** Next.js `16.2.6`, React 19, TypeScript, Tailwind CSS v4
- **Edge Runtime:** OpenNext (`@opennextjs/cloudflare`), Cloudflare Workers (`wrangler` v4)
- **Media & Cards:** `@lottiefiles/dotlottie-web`, `satori` / `next/og`, `nanoid`

---

## Project Structure

```text
vibe-hai/
├── app/
│   ├── api/
│   │   ├── create/route.tsx     # Creates a meme slug from templateId, name & message
│   │   ├── og/route.tsx         # Default OG image endpoint
│   │   ├── og/[slug]/route.tsx  # Dynamic 1200x630 OG card per slug
│   │   └── view/[slug]/route.tsx# JSON view endpoint for meme data
│   ├── create/[id]/page.tsx     # Template customization page
│   ├── view/[slug]/page.tsx     # Shareable recipient view page
│   └── page.tsx                 # Template gallery homepage
├── components/                  # GeneratorForm, LottiePlayer, ShareButton, TemplateCard
├── data/templates.ts            # Animated template definitions & preset captions
├── lib/store.ts                 # Slug generator & in-memory store (MVP)
├── open-next.config.ts          # OpenNext Cloudflare adapter config
└── wrangler.jsonc               # Cloudflare Workers & assets configuration
```

---

## Getting Started

### Local Development

```bash
git clone https://github.com/HarriiM04/vibe-hai.git
cd vibe-hai
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

*(Optional)* Set `NEXT_PUBLIC_BASE_URL` if deploying behind a custom domain for canonical share links.

### Deploy to Cloudflare Workers

```bash
npm run deploy
# Runs: npm run build && npx opennextjs-cloudflare build && wrangler deploy
```

> **Note:** `lib/store.ts` currently uses an in-memory `Map` for MVP simplicity; swap in Cloudflare KV, D1, or Redis for persistent multi-isolate storage in production.
