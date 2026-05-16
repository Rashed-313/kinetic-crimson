# KineticCrimson

KineticCrimson is a premium interactive motion playground built with a crimson-on-matte-black visual system. It demonstrates controlled UI motion, scroll storytelling, SVG path animation, pointer-aware cards, and performance-minded animation patterns.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Motion for React for UI reveal and interaction states
- GSAP + ScrollTrigger + `@gsap/react` for scroll storytelling
- Anime.js for SVG/path animation
- Lenis for desktop smooth scrolling
- lucide-react icons

## Run Locally

```bash
npm.cmd install
npm.cmd run dev
```

Open:

```text
http://127.0.0.1:3030
```

PowerShell may block the plain `npm` shim on this machine, so `npm.cmd` is the reliable command.

## Build

```bash
npm.cmd run build
```

## Animation Separation

- Motion for React: Hero typography, card reveals, hover/tap micro-interactions.
- GSAP: Scroll Choreography section only.
- Anime.js: Vector Pulse SVG/path animation only.
- Lenis: Scroll feel only, not section animation.

Keeping each library scoped prevents animation conflicts and makes the project easier to debug.

## Performance and Accessibility Notes

- Lenis is disabled for `prefers-reduced-motion` and coarse/touch pointers.
- Global reduced-motion CSS short-circuits transitions and animations for users who request it.
- Mobile effects are lighter: less glow, no desktop cursor layer, shorter scroll/SVG timing.
- Animated movement favors transform and opacity to avoid layout recalculation.
- Anchor navigation uses scroll padding so fixed navigation does not cover section starts.
- A skip link is included for keyboard users.

## Vercel Deployment

This is a standard Next.js app and can be deployed on Vercel with the default framework preset.

Build command:

```bash
npm run build
```

Output is managed by Next.js/Vercel automatically. No custom server is required.
