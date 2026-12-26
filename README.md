# Vaishnavi Lande — SRE Portfolio

A light, accessible SRE portfolio built with React 19, TanStack Start, Tailwind CSS v4 and Framer Motion. It uses a responsive, CSS-animated observability console with illustrative telemetry, not live production metrics. This Lovable environment requires TanStack Start, so it is not a Next.js App Router project.

## Setup

```sh
bun install
bun run dev
```

## Editing content

Update `src/data/portfolio.ts` for identity, projects, experience, systems notes and skills. Set `email` and `github` only to verified values. Add the supplied resume at `public/resume.pdf` and set `resume` to `/resume.pdf`. Unknown project implementation details and repository URLs are explicitly marked TODO. No resume or contact address has been fabricated.

## Hero visualization

The hero console visualizes request flow, metric traces and sample log events. All values are illustrative and explicitly marked simulated. Animations stop when the visitor requests reduced motion. The console is responsive and uses no external visual assets.

## Tests

```sh
bun run test
```

## Deployment

Publish through Lovable for the supported hosted deployment. For an external host, use a TanStack Start-compatible deployment adapter and that provider’s current Start instructions; do not use a Next.js deployment preset. The existing Vite configuration targets Lovable’s managed runtime. Lighthouse >90 is a target, not a measured guarantee; benchmark the published URL on representative devices.
