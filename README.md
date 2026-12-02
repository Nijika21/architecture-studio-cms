# architecture-studio-cms

Architectural monograph and publishing CMS starter built with Next.js, TypeScript, PostgreSQL, Prisma, Better Auth, and Tailwind CSS.

Live site built on this architecture: [lima-atelier.vercel.app](https://lima-atelier.vercel.app)

## What is included

- **Comparative scale plate (`/`)**: renders building SVG footprints at one shared architectural scale.
- **Filterable work archive (`/work`)**: filter projects by typology and status.
- **Studio CMS shell (`/cms`)**: internal project list with ordering, draft/published states, and SVG footprint metadata.
- **Prisma schema (`prisma/schema.prisma`)**: models for projects, team members, and studio pages.

## Getting started

```bash
cp .env.example .env
pnpm install
pnpm db:generate
pnpm dev
```
