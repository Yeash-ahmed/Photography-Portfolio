# Yeash Ahmed — Photography Portfolio

A dark, editorial photography portfolio of travel photos from across
Bangladesh — Sylhet, Rangamati, Barguna and more.

**Live site:** https://photography-portfolio-yeash2.vercel.app/

## What it is

- **Hero slideshow** — landscape photos that auto-play, with arrows, dots
  and a counter
- **Explore by Place** — large district cards; tap one to see every photo
  from that place in a plain grid
- **Photo viewer** — click any photo to view it fullscreen, with keyboard
  navigation
- **About Me** — at the bottom of the home page, with social links and email
- **Admin** — add photos, districts and edit the About section from
  `/admin`

Photos are hosted on Google Drive and served through Drive links, so new
districts can be added by dropping a folder of photos in Drive.

## Built with

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

```
src/
  app/          Home page, district pages (/place/[slug]), admin
  components/   Navbar, hero slideshow, lightbox
  lib/store.ts  Photos, districts and About content (the data source)
```

Photos, districts and the About section live in `src/lib/store.ts` — edit
that file to change what the site shows.
