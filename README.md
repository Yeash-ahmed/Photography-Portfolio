# Yeash Ahmed — Photography Portfolio

A dark editorial photography portfolio (Design 2 Dark Editorial + Design 5
Fullscreen Slideshow), built with **Next.js 14 (App Router) + TypeScript +
Tailwind CSS**, ready to deploy on **Vercel**.

## What is inside

**Public side (no login)**
- Sticky nav: `YEASH AHMED` — Home / Places / About (About jumps to `#about`)
- Hero: fullscreen slideshow of landscape photos, auto-play every 5s, with
  prev/next arrows, dots and a counter
- **Explore by Place**: large 2-column grid cards. Each card shows the
  district name directly on the photo (Sylhet, Rangamati, Cox's Bazar,
  Street, Moments) — no photo count on the cards
- District gallery page `/place/[slug]`: photo grid, tag filter
  (Street / Landscape / People / Random) and a fullscreen lightbox with
  prev/next + keyboard arrows (← → to move, Esc to close)
- **About Me — last on the home page, big and full** (no Read More / See All):
  details on the left, portrait on the right, social handles + email below

**Admin side — `/admin`**
- Demo login gate: username `admin`, password `yeash2026`
  (shown as a hint on the login page too). This is a **demo gate, not
  production auth** — anyone who knows the password can log in, and edits
  are stored in the browser's localStorage. For a real site, replace it with
  proper auth (e.g. Supabase Auth) — see "Going further" below.
- Add a photo: upload a file (stored as a data URL) or paste an image URL.
  Fields: title, district (pick an existing one or add a new district),
  location name, tag, date, featured in hero (yes/no), district cover
  (yes/no)
- Manage photos: change a photo's district, add/remove from the hero
  slideshow, set as district cover, delete
- Edit About Me: name, title, bio, portrait URL, email, Instagram, Facebook,
  YouTube
- Reset to the 28 demo photos any time

All admin changes save to `localStorage` (key `yeash-portfolio-v1`) and show
up on the public side immediately — no redeploy needed.

## Run locally

```bash
cd photography-portfolio
npm install
npm run dev
```

Open http://localhost:3000 — admin is at http://localhost:3000/admin

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel (free)

1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Yeash Ahmed photography portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/photography-portfolio.git
   git push -u origin main
   ```
2. Go to https://vercel.com/new and **Import** that repository.
3. Vercel detects Next.js automatically — leave the defaults and click
   **Deploy**. No environment variables are needed.
4. You get a live URL like `https://photography-portfolio.vercel.app`.
   Every `git push` to `main` redeploys automatically.

## How Yeash replaces the demo photos

1. Open the live site and go to `/admin`, log in with `admin` / `yeash2026`.
2. **Add a photo**: upload a file or paste an image URL, fill in title,
   district, location and tag, tick "Featured in hero slideshow" if it
   should appear in the top slideshow, tick "District cover photo" if it
   should be the card image for that district.
3. To remove a demo photo, use **Delete** in the "All photos" list.
4. To add a new district (e.g. Bandarban): choose "+ Add a new district…"
   in the district dropdown while adding a photo — a new card appears on
   the home page automatically.
5. Edit the **About Me** section at the bottom of the admin page and save.

Note: photos and edits live in the browser's localStorage, so they are
per-browser. If you open the site in a different browser, you will see the
demo photos again until you repeat the edits there.

## Going further (when ready)

- **Real backend**: move photos + About into Supabase (database + Storage +
  Auth). Then uploads are shared for every visitor and the admin login is
  secure. The `src/lib/store.ts` file is the one place to swap out.
- **Custom domain**: add it in Vercel → Project → Settings → Domains.
- **Real photos**: replace the Unsplash demo URLs in `src/lib/store.ts`
  (`SEED_PHOTOS`) or delete them from `/admin` and upload your own.
