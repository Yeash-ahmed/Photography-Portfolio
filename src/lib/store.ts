// Yeash Ahmed — Photography Portfolio
// Data model + seed data + localStorage store.
// No external DB: the admin edits are saved to localStorage in the visitor's
// browser and show up immediately on the public side. A real backend
// (Supabase) can replace this store later — see README.md.

export type Tag = "Street" | "Landscape" | "People" | "Random";

export interface District {
  slug: string;
  label: string;
}

export interface Photo {
  id: string;
  title: string;
  district: string; // slug
  location: string;
  tag: Tag;
  date: string; // YYYY-MM-DD
  src: string;
  featured: boolean; // show in the hero slideshow
  cover: boolean; // cover photo of its district card
}

export interface AboutInfo {
  name: string;
  title: string;
  bio: string;
  portrait: string;
  email: string;
  instagram: string;
  facebook: string;
  youtube: string;
}

export interface StoreData {
  photos: Photo[];
  districts: District[];
  about: AboutInfo;
}

export const STORAGE_KEY = "yeash-portfolio-v1";
export const ADMIN_SESSION_KEY = "yeash-portfolio-admin";

const u = (id: string) =>
  `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`;

export const SEED_DISTRICTS: District[] = [
  { slug: "sylhet", label: "Sylhet" },
  { slug: "rangamati", label: "Rangamati" },
  { slug: "coxs-bazar", label: "Cox's Bazar" },
  { slug: "street", label: "Street" },
  { slug: "moments", label: "Moments" },
];

export const SEED_ABOUT: AboutInfo = {
  name: "Yeash Ahmed",
  title: "Photographer & Visual Storyteller",
  bio: "Hi, I'm Yeash Ahmed — a photographer travelling across Bangladesh, capturing streets, hills, lakes and everyday moments. From the foggy tea hills of Sylhet to the calm waters of Rangamati and the endless waves of Cox's Bazar, I photograph the places I visit and the people I meet along the way.\n\nI also shoot street photography — unplanned frames, honest light, and the small stories hidden in a busy city. This portfolio is my travel diary in pictures: every district is a chapter, every photo is a moment I didn't want to forget.",
  portrait: u("photo-1507003211169-0a1dd7228f2d"),
  email: "hello@yeashahmed.com",
  instagram: "https://instagram.com/yeashahmed",
  facebook: "https://facebook.com/yeashahmed",
  youtube: "https://youtube.com/@MicroWildOfficiall",
};

let n = 0;
const p = (
  title: string,
  district: string,
  location: string,
  tag: Tag,
  date: string,
  src: string,
  featured = false,
  cover = false,
): Photo => ({ id: `seed-${++n}`, title, district, location, tag, date, src, featured, cover });

export const SEED_PHOTOS: Photo[] = [
  // ---- Sylhet (6) ----
  p("Fog Over the Tea Hills", "sylhet", "Sylhet", "Landscape", "2026-11-02", u("photo-1470071459604-3b5ec3a7fe05"), true, true),
  p("Morning in the Mountains", "sylhet", "Sylhet", "Landscape", "2026-11-02", u("photo-1500530855697-b586d89ba3ee")),
  p("Pine Forest Trail", "sylhet", "Sylhet", "Landscape", "2026-11-03", u("photo-1509316975850-ff9c5deb0cd9")),
  p("Lake at First Light", "sylhet", "Sylhet", "Landscape", "2026-11-03", u("photo-1501785888041-af3ef285b470")),
  p("High Lake, Quiet Water", "sylhet", "Sylhet", "Landscape", "2026-11-04", u("photo-1493246507139-91e8fad9978e")),
  p("Green Meadow After Rain", "sylhet", "Sylhet", "Landscape", "2026-11-04", u("photo-1472214103451-9374bd1c798e")),
  // ---- Rangamati (6) ----
  p("Boat on Kaptai Lake", "rangamati", "Rangamati", "Landscape", "2026-10-18", u("photo-1476514525535-07fb3b4ae5f1"), true, true),
  p("Still Water, Far Hills", "rangamati", "Rangamati", "Landscape", "2026-10-18", u("photo-1501785888041-af3ef285b470")),
  p("Mountain Lake", "rangamati", "Rangamati", "Landscape", "2026-10-19", u("photo-1493246507139-91e8fad9978e")),
  p("Foggy Morning Hills", "rangamati", "Rangamati", "Landscape", "2026-10-19", u("photo-1470071459604-3b5ec3a7fe05")),
  p("Forest Above the Lake", "rangamati", "Rangamati", "Landscape", "2026-10-20", u("photo-1509316975850-ff9c5deb0cd9")),
  p("Golden Hour on the Water", "rangamati", "Rangamati", "Landscape", "2026-10-20", u("photo-1500530855697-b586d89ba3ee")),
  // ---- Cox's Bazar (6) ----
  p("Waves at Cox's Bazar", "coxs-bazar", "Cox's Bazar", "Landscape", "2026-09-12", u("photo-1518837695005-2083093ee35b"), true, true),
  p("The Longest Beach", "coxs-bazar", "Cox's Bazar", "Landscape", "2026-09-12", u("photo-1501785888041-af3ef285b470")),
  p("Sea Breeze, Open Sky", "coxs-bazar", "Cox's Bazar", "Landscape", "2026-09-13", u("photo-1472214103451-9374bd1c798e")),
  p("Evening by the Sea", "coxs-bazar", "Cox's Bazar", "Landscape", "2026-09-13", u("photo-1493246507139-91e8fad9978e")),
  p("Morning Fog on the Shore", "coxs-bazar", "Cox's Bazar", "Landscape", "2026-09-14", u("photo-1470071459604-3b5ec3a7fe05")),
  p("Hills Behind the Beach", "coxs-bazar", "Cox's Bazar", "Landscape", "2026-09-14", u("photo-1500530855697-b586d89ba3ee")),
  // ---- Street (6) ----
  p("City Crossing", "street", "Dhaka", "Street", "2026-11-15", u("photo-1449824913935-59a10b8d2000"), false, true),
  p("Rush Hour", "street", "Dhaka", "Street", "2026-11-15", u("photo-1477959858617-67f85cf4f1df")),
  p("Streets in the Rain", "street", "Dhaka", "Street", "2026-11-16", u("photo-1519501025264-65ba15a82390")),
  p("A Quiet Corner", "street", "Chattogram", "Street", "2026-11-16", u("photo-1444723121867-7a241cacace9")),
  p("People Passing By", "street", "Dhaka", "People", "2026-11-17", u("photo-1480714378408-67cf0d13bc1b")),
  p("The City Never Sleeps", "street", "Dhaka", "Street", "2026-11-17", u("photo-1514565131-fce0801e5785")),
  // ---- Moments / random (4) ----
  p("The Wild One", "moments", "Sylhet", "Random", "2026-11-05", u("photo-1546182990-dffeafbe841d"), false, true),
  p("Meadow Light", "moments", "Rangamati", "Random", "2026-10-21", u("photo-1472214103451-9374bd1c798e")),
  p("Into the Pines", "moments", "Sylhet", "Random", "2026-11-05", u("photo-1509316975850-ff9c5deb0cd9")),
  p("Fog and Silence", "moments", "Cox's Bazar", "Random", "2026-09-15", u("photo-1470071459604-3b5ec3a7fe05")),
];

export const SEED_STORE: StoreData = {
  photos: SEED_PHOTOS,
  districts: SEED_DISTRICTS,
  about: SEED_ABOUT,
};

export function loadStore(): StoreData {
  if (typeof window === "undefined") return SEED_STORE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_STORE;
    const parsed = JSON.parse(raw) as StoreData;
    if (!parsed.photos || !parsed.districts || !parsed.about) return SEED_STORE;
    return parsed;
  } catch {
    return SEED_STORE;
  }
}

export function saveStore(data: StoreData) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage full (e.g. large uploaded photos) — ignore silently
  }
}

export function districtLabel(districts: District[], slug: string): string {
  return districts.find((d) => d.slug === slug)?.label ?? slug;
}

export function coverFor(districtSlug: string, photos: Photo[]): Photo | undefined {
  return (
    photos.find((ph) => ph.district === districtSlug && ph.cover) ??
    photos.find((ph) => ph.district === districtSlug)
  );
}

export function slugify(label: string): string {
  return label
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const TAGS: Tag[] = ["Street", "Landscape", "People", "Random"];
