# EverMotion Studios

Premium creative web design studio website. Dark, editorial aesthetic with oversized typography, Lenis smooth scrolling, scroll-linked motion, scramble hover effects and curtain-wipe navigation transitions.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS 4** + **shadcn/ui** component library
- **Framer Motion** for animations and scroll-linked reveals
- **Lenis** for smooth scrolling
- **Prisma** (SQLite client) available for data needs
- **Bun** as the package manager / runtime

## Getting started

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Production build:

```bash
bun run build
bun run start
```

## Project structure

```
src/app/                 App router: layout, page, global styles, favicon
src/components/site/     Website sections (hero, work, about, process, services, FAQ, contact, footer, nav, marquee, curtains)
src/components/ui/       shadcn/ui component library
src/lib/                 Utilities, hooks and site data
src/hooks/               Shared React hooks
public/                  Static assets (logo, project images, robots.txt)
prisma/                  Prisma schema (SQLite)
```

## Sections

Home (hero + work showcase) · About · Process · Services & Packages · FAQ · Contact — with a sticky footer. The contact form is wired to Formspree and delivers submissions to the studio inbox.

## Notes

- The dev script runs on port 3000 and writes logs to `dev.log` (gitignored).
- `prisma` scripts (`db:push`, `db:generate`, …) are available if the Prisma/SQLite layer is used; the SQLite database file itself is generated locally and is not committed.
