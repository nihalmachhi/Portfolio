# Nihal Machhi — Portfolio

A personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, Motion, and Embla Carousel. It presents selected software projects, an About page, writing, and a locally hosted manga shelf.

## Pages

- `/` — introduction, selected work, and tools
- `/about` — profile, work journey, hackathons, certificate preview, and manga link
- `/work/meshcompute` — distributed task coordination case study
- `/work/routemesh` — asynchronous reverse proxy case study
- `/work/syncmesh` — offline-first replication case study
- `/manga` — interactive shelf of six manga titles
- `/books` — redirects to `/manga`
- `/writing` and `/writing/[slug]` — writing and speaking entries

## Features

- Responsive navigation with an animated active-page indicator
- Drag, arrow, keyboard, and horizontal trackpad controls for carousels
- Reduced-motion support and keyboard-visible focus states
- Motion-based project case studies and locally stored project artwork
- Certificate preview with a link to its verification page
- Vercel deployment support

## Tech stack

- Next.js 15 App Router and React 19
- TypeScript
- Tailwind CSS v4
- Motion (`motion`)
- Embla Carousel (`embla-carousel-react`)
- Phosphor Icons (`@phosphor-icons/react`)
- Sharp for local image processing scripts

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Project structure

```text
app/                 App Router pages and global styles
components/          Shared UI, carousels, and About sections
components/about/    About page sections
components/project/  Case study sections and media
lib/data.ts          Profile and selected-work cards
lib/about.ts         About page content
lib/projects.ts      Project case study content
lib/manga.ts         Manga shelf entries
lib/writing.ts       Writing and speaking entries
public/              Local images, certificate, resume, and project media
scripts/             Local asset processing scripts
```

## Updating content

Edit the relevant file in `lib/` to change portfolio text and metadata. Keep images in `public/` and reference them with local paths such as `/work/meshcompute-sky-stall.webp`. Manga entries are defined in `lib/manga.ts`; the shelf uses neutral SVG title cards rather than manga cover artwork. Project case studies are defined in `lib/projects.ts`.

## Vercel Analytics

The root layout renders `@vercel/analytics/next`, which records page views for the App Router pages and routes in the Vercel dashboard. Enable Web Analytics for the Vercel project to view traffic after deployment. This portfolio has no API endpoints; function-request analytics are not applicable.
