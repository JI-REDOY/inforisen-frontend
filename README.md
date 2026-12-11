# Inforisen — SMM Panel Landing Page

A pixel-accurate, responsive, and interactive frontend recreation of the **Inforisen SMM Panel** Figma design built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Highlights

- **Pixel-Accurate Visual Fidelity:** Faithfully matches the Figma layout across all 17 landing page sections, including typography (`Poetsen One`, `Geist Mono`, `Plus Jakarta Sans`), warm dark palette (`#050403` / `#e8772e`), glowing ambient lighting, fading C-bracket country timeline, 4K vector outlined footer banner with frosted glass horizon slats, and custom 3D icon assets.
- **Fully Responsive:** Adapts seamlessly across mobile, tablet, and desktop viewports with a sticky frosted navbar, animated mobile drawer, responsive grid breakpoints, and zero horizontal overflow (`overflow-x: clip`).
- **Smooth Animations & Interactions:**
  - Animated count-up metrics (`StatsBar`) with `prefers-reduced-motion` support
  - Interactive 13-platform service switcher with animated transitions (`Services`)
  - Interactive multi-page feature carousels (`WhoCanBenefit`, `Testimonials`)
  - Smooth expand/collapse accordions with default open states (`Advantages`, `FAQ`)
  - Interactive client feedback focus slider (`Countries`)
  - Subtle floating motion, hover elevation, and scroll-triggered reveals across all sections

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Icons:** Lucide React & React Icons

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Typecheck, lint, and build for production
npx tsc --noEmit
npm run lint
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Deployment

Configured with static image delivery (`images: { unoptimized: true }` in `next.config.ts`) so all assets in `public/images/` load reliably on **Vercel** or **Netlify** out of the box.
