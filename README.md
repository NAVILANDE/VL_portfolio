# Vaishnavi Lande — SRE Portfolio

A dark, accessible portfolio built with React 19, TanStack Start, Tailwind CSS v4, Framer Motion and a lazy-loaded React Three Fiber visualization. This Lovable environment requires TanStack Start, so it is not a Next.js App Router project.

## Setup

```sh
bun install
bun run dev
```

## Editing content

Update `src/data/portfolio.ts` for identity, projects, experience, systems notes and skills. Set `email` and `github` only to verified values. Add the supplied resume at `public/resume.pdf` and set `resume` to `/resume.pdf`. Unknown project implementation details and repository URLs are explicitly marked TODO. No resume or contact address has been fabricated.

## Visualization

The hero text and static SVG render first. The graph loads only on screens at least 768px wide with more than four reported CPU cores, with no reduced-motion or data-saver preference. Rendering is capped at 30 requested frames per second and stops when off-screen or the tab is hidden. No external 3D assets are fetched.

## Tests

```sh
bun run test
```

## Deployment

Publish through Lovable for the supported hosted deployment. For an external host, use a TanStack Start-compatible deployment adapter and that provider’s current Start instructions; do not use a Next.js deployment preset. The existing Vite configuration targets Lovable’s managed runtime. Lighthouse >90 is a target, not a measured guarantee; benchmark the published URL on representative devices.
