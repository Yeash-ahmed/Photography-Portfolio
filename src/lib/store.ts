// Yeash Ahmed — Photography Portfolio
// Data model + fallback seed data.
// The live data lives in Supabase (tables: districts, photos, about;
// Storage bucket "photos" for new uploads). The seed below is only a
// fallback so the site still shows photos if Supabase is unreachable.
// Admin edits go to Supabase — see src/components/usePortfolio.ts.
//
// Photos are the photographer's own work, hosted on Google Drive (public
// "Anyone with the link can view") and served via Drive thumbnail URLs.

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
  sort?: number; // order inside the district (lowest first)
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

const u = (id: string) =>
  `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`;

// Google Drive thumbnail URL for a photo in the public Portfolio folder.
const d = (fileId: string) =>
  `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;

export const SEED_DISTRICTS: District[] = [
  { slug: "sylhet", label: "Sylhet" },
  { slug: "rangamati", label: "Rangamati" },
  { slug: "barguna", label: "Barguna" },
  { slug: "sitakunda", label: "Sitakunda" },
  { slug: "july-revolution", label: "July Revolution" },
];

export const SEED_ABOUT: AboutInfo = {
  name: "Yeash Ahmed",
  title: "Photographer & Visual Storyteller",
  bio: "Hi, I'm Yeash Ahmed — a photographer who loves capturing everyday moments through my lens. From quiet street corners to the open landscapes of nature, taking pictures is how I see the world and how I remember it.\n\nI'm currently a student, and whenever I get time, I go out with my camera — chasing light, stories and small details most people walk past. This portfolio is a collection of those moments: street scenes, nature, and everything in between.",
  portrait: "https://gfclqfjobqpznwxjbiwy.supabase.co/storage/v1/object/public/photos/about-yeash.jpg",
  email: "yeashahmed23@gmail.com",
  instagram: "https://www.instagram.com/_your_yeash_/",
  facebook: "https://www.facebook.com/yeash.ahmed.75436",
  youtube: "",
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
  id?: string,
): Photo => ({ id: id ?? `seed-${++n}`, title, district, location, tag, date, src, featured, cover });

export const SEED_PHOTOS: Photo[] = [
  // ---- Sylhet (26) ----
  p("Walking the Green Railway", "sylhet", "Sylhet", "People", "2026-06-19", d("1P64t_pL_1S-XRyNLmPJJJwexNZLrvb2M"), false, true, "drive-1P64t_pL"),
  p("Tea Picker Under a Big Sky", "sylhet", "Sylhet", "People", "2026-06-19", d("1CkZHKIBV0mCrEM8zKQfDSddQ3_s7utgg"), false, false, "drive-1CkZHKIB"),
  p("Into the Flooded Forest", "sylhet", "Sylhet", "Landscape", "2026-06-17", d("135tkTKmBNr8VO8ic6buCntILIX-LmpzY"), false, false, "drive-135tkTKm"),
  p("Buffalo on the Riverbank", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1XxenXB-fl2bPl5k5OrmUfAi5slgNHxd4"), true, false, "drive-1XxenXB-"),
  p("Stones Balanced on the River", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1bIYnDCXq9v6x9IojkgELqZ_YMRGen_uh"), false, false, "drive-1bIYnDCX"),
  p("Hillside Town in Green", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1AmCnekXmnYaGE2epqM70mq0WRrFCfX9l"), false, false, "drive-1AmCnekX"),
  p("Evening Boat on the River", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("16Jwu82B8cl3_vKrbz1_ehpXx00KX-NMr"), false, false, "drive-16Jwu82B"),
  p("Evening Sky Over the River", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1b1Iyr61AXMLds63jwo_IcsyowzJZfzPR"), false, false, "drive-1b1Iyr61"),
  p("Stones of the River Valley", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1XKB9lLHuy6LbzafH6JEi1y_3q0czjBWY"), false, false, "drive-1XKB9lLH"),
  p("A Bird Above the Green Hills", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1wOcwiCXUEYO-KJifkWBgNbwhFSvdLLNC"), false, false, "drive-1wOcwiCX"),
  p("Bridge Across the Misty Valley", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1Pc2cNH3mrGzjQOLcsg8Qy40RczrjPJiE"), false, false, "drive-1Pc2cNH3"),
  p("Bridge Over the River Gorge", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1BzoK8jyaiGF6W2mDJ5cbD6kP99HuKMCo"), true, false, "drive-1BzoK8jy"),
  p("Red Truck on the Hill Bridge", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("13wyON8w79cjmCMy0hL1IDN7HVpxF6RRg"), false, false, "drive-13wyON8w"),
  p("The Lone Tree in the Field", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1rJ4RyRzQWgfyZuqr-5NyptLW0m_G_zbM"), false, false, "drive-1rJ4RyRz"),
  p("River Under Storm Clouds", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1v3UXZswx9ODjmYIT1ow1myGHzaiaH3Cb"), true, false, "drive-1v3UXZsw"),
  p("A Seedling Among the Stones", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1wMeQqJoeFY286NK7653mL53_3baq7FmU"), false, false, "drive-1wMeQqJo"),
  p("The Red-Canopy Boat", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1NfgHEIM8lGXoU1zSfzPBpq4b4D3shn2v"), false, false, "drive-1NfgHEIM"),
  p("Path to the Green Hill", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1fPWbw8K7nnGahElHXEKUN0sGBTw9iSA_"), false, false, "drive-1fPWbw8K"),
  p("A Child in the Clear Stream", "sylhet", "Sylhet", "People", "2026-06-19", d("19FkCcMxcMpXDUYoOalmZpCbN5BeEOgTN"), false, false, "drive-19FkCcMx"),
  p("The Lone Boatman", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1HJcz8bw7Qnh1MkUTN7ocDPofDiuumB8r"), false, false, "drive-1HJcz8bw"),
  p("Boats Waiting Out the Storm", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1RD7uyiQo0ZnczNqzDrrO8XiJ0znrB5CW"), false, false, "drive-1RD7uyiQ"),
  p("Tea at Sunset", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1gt8Qt3DJ32LBSz1c22vX-c0G_Qj2Y_uE"), false, false, "drive-1gt8Qt3D"),
  p("Tea Pickers in the Rain", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1by2L8bKuwwQWsD0h34Vv7ONa3X702rxI"), false, false, "drive-1by2L8bK"),
  p("The Old Banyan Tree", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1XMEbpfoZA_DO6pcXhDSUHLzMOTlRggZ3"), false, false, "drive-1XMEbpfo"),
  p("Football on the Green Hill", "sylhet", "Sylhet", "People", "2026-06-19", d("1PTuDWRyzmuAt2HcAvVS4C61nd-p7nQbe"), false, false, "drive-1PTuDWRy"),
  p("The Decorated Horse", "sylhet", "Sylhet", "Landscape", "2026-06-19", d("1-I_tLtvXB47cvkezWzbY2ed_y3ltVr19"), false, false, "drive-1-I_tLtv"),
  // ---- Rangamati (15) ----
  p("The Big Boat on the Lake", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1nCaSgd32z9mvUgijYO-4fYpYSBojci4w"), true, false, "drive-1nCaSgd3"),
  p("Sunset Over the Lake", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1DwylVIJlGpQQvgazdgSETVxiSVpGM8n6"), false, false, "drive-1DwylVIJ"),
  p("Passengers on the Lake Boat", "rangamati", "Rangamati", "People", "2025-08-09", d("12WtVt4xtx02N86p7aoHDQDUvnoznMbXK"), false, false, "drive-12WtVt4x"),
  p("The Golden Buddha on the Hill", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1gCm2RGVTK9X6OFPzNRvZX-Gfk1A7fj8l"), false, false, "drive-1gCm2RGV"),
  p("A Small Boat in a Wide Lake", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1b24b7iNLEL-y3bkDMh5ObS-KkCgLZSJ8"), false, false, "drive-1b24b7iN"),
  p("Three Boats on the Lake", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1h1XXvlGKW1MfMbDEI1EARQFOQUy9kFVQ"), false, false, "drive-1h1XXvlG"),
  p("Boat Loaded with Bananas", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1OyLHBKbw7RrZYPgSG-EpLNo-bwM8jo5C"), false, false, "drive-1OyLHBKb"),
  p("Tree Standing in the Lake", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("15Qkfeyc4SEnU29byqY_Dmv022ZsovPMU"), false, true, "drive-15Qkfeyc"),
  p("The Teal Boat at the Shore", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1kwTQf3Yz30Ah0NkI56tYC2oBeOScPVD_"), false, false, "drive-1kwTQf3Y"),
  p("Boat Under the Big Tree", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1ye1umu_SQRr_pB_kysD2v_TPd3cA_7mE"), false, false, "drive-1ye1umu_"),
  p("Golden Hour by the Lake", "rangamati", "Rangamati", "People", "2025-08-11", d("1203npONSPI4tv8x3TbrnSDNSz_wMVp6X"), true, false, "drive-1203npON"),
  p("Swings at Sunset", "rangamati", "Rangamati", "People", "2025-08-08", d("1ww5c9-VaHQmOdqh_yj6_CtGdzQhjSq6l"), false, false, "drive-1ww5c9-V"),
  p("The Winding Hill Road", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1F1wadU5g0VBWcE6sDurOog8taK_eT-G9"), false, false, "drive-1F1wadU5"),
  p("Kingfisher Over the River", "rangamati", "Rangamati", "Landscape", "2025-08-09", d("1BTMc6sQQUYDAox80MbQU9ugR_4pt7pi7"), false, false, "drive-1BTMc6sQ"),
  p("The Wide River Between Hills", "rangamati", "Rangamati", "Landscape", "2025-08-08", d("1Su0ivGcZFnSkrJ7o9FKv-JIV1_RDWr4c"), false, false, "drive-1Su0ivGc"),
  // ---- Barguna (12) ----
  p("A Swing Under the Big Tree", "barguna", "Barguna", "Landscape", "2026-09-05", d("1yAKIlB8MR81CUWkrSqVz3KwcN3MIAW9U"), false, false, "drive-1yAKIlB8"),
  p("Bird on a Bare Branch at Dusk", "barguna", "Barguna", "Landscape", "2026-09-05", d("1CUTpNhqLH7tLxSBbAoUXW1Zj28RW5E2D"), false, false, "drive-1CUTpNhq"),
  p("Sunset Through the Branches", "barguna", "Barguna", "Landscape", "2026-09-05", d("15p1APBBO3PwGOZ_FobvfVI8qsdbNcAvS"), false, false, "drive-15p1APBB"),
  p("The Leaning Tree in the Water", "barguna", "Barguna", "Landscape", "2026-09-05", d("1HG30Uvy1mpl3J4OBILq84_KbHTRID6tY"), false, false, "drive-1HG30Uvy"),
  p("Walking the Shore at Sunset", "barguna", "Barguna", "People", "2026-09-05", d("1LRr947bNcibJiUCFUkm0OySI3FfZl5Xa"), false, false, "drive-1LRr947b"),
  p("Trees Framing the Evening Boat", "barguna", "Barguna", "Landscape", "2026-09-05", d("1e01bm1t-VYCP4QSa0hz39fVF8MpriWpM"), false, false, "drive-1e01bm1t"),
  p("A Bird on the Gnarled Branch", "barguna", "Barguna", "Landscape", "2026-09-05", d("1_-PDyyl5M8vAsMzK0TQcsIHJckg1Zuug"), false, false, "drive-1_-PDyyl"),
  p("Mangroves Under a Fiery Sky", "barguna", "Barguna", "Landscape", "2026-09-05", d("1pgwumjUy3w24kFgyt74A-x_FTvaIGU1L"), false, true, "drive-1pgwumjU"),
  p("Evening on the Shore", "barguna", "Barguna", "People", "2026-09-05", d("1ZQDoHRLz5RKqFPLGKqbEzCFhtjpSymt4"), false, false, "drive-1ZQDoHRL"),
  p("Green Mangroves at the Water's Edge", "barguna", "Barguna", "Landscape", "2026-09-05", d("1QsP_td4XGU_vrhu0rvRPEoMnQE_T021Y"), false, false, "drive-1QsP_td4"),
  p("Two Geese Grazing by the Water", "barguna", "Barguna", "Landscape", "2026-09-05", d("13uvQ6cEYq-4LgrNbnH20IxcBekpn5QNX"), false, false, "drive-13uvQ6cE"),
  p("Running Across the Green Field", "barguna", "Barguna", "People", "2026-09-05", d("18GBadOPB5bdQ4kRfLQHhYKtw9XgMGwnM"), false, false, "drive-18GBadOP"),
  // ---- Sitakunda (7) ----
  p("Boating on the Green Lake", "sitakunda", "Sitakunda", "Landscape", "2026-12-02", d("1AZDgmT8zljoMXXGM3g5VyljD4EHMcBBO"), false, true, "drive-1AZDgmT8"),
  p("Kayaks Lined Up at Sunset", "sitakunda", "Sitakunda", "Landscape", "2026-12-02", d("1MaJsIZA5wAYoX5_9Z0_xQGivfL_20xrG"), false, false, "drive-1MaJsIZA"),
  p("Kayaking on the Calm Lake", "sitakunda", "Sitakunda", "People", "2026-12-02", d("1RhCmw1A2AgFxtgWJgIWDlNFM73OiRG23"), false, false, "drive-1RhCmw1A"),
  p("Morning Trail Through the Green Hills", "sitakunda", "Sitakunda", "Landscape", "2026-12-02", d("1DXG1g7JsVY-jqSLVNICWH09jkFjYjjqU"), false, false, "drive-1DXG1g7J"),
  p("Boats on the Blue Sea", "sitakunda", "Sitakunda", "Landscape", "2026-12-02", d("1H9ClLdIzoJRffBDnsQpbsz_8bEJ-XAOT"), false, false, "drive-1H9ClLdI"),
  p("View From the Hilltop", "sitakunda", "Sitakunda", "Landscape", "2024-06-03", d("1XeuvGhnAFke-KnuCu-VGrEUAq7Q2HC0w"), false, false, "drive-1XeuvGhn"),
  p("Golden Light Through the Tall Trees", "sitakunda", "Sitakunda", "Landscape", "2026-12-02", d("1Hs-BhtG6Fv3loxBZ3U8IMxyKvPP-8vXO"), false, false, "drive-1Hs-BhtG"),
  // ---- July Revolution (22) ----
  p("Waving the Flag Above the Crowd", "july-revolution", "July Revolution", "People", "2024-12-31", d("14qGQyCJWP3jKobi0zyGuaRBUHS4B0dLu"), false, true, "drive-14qGQyCJ"),
  p("Flag on the Pole, Against the Storm", "july-revolution", "July Revolution", "People", "2024-08-03", d("1ICq2CKhGDgNor4fmltYRf-i9UUKAaTnI"), false, false, "drive-1ICq2CKh"),
  p("The March Under the Green Canopy", "july-revolution", "July Revolution", "People", "2024-12-31", d("12O4QFwhhDsX_GTrjGb3xVTwmLrc0UcV_"), false, false, "drive-12O4QFwh"),
  p("The Crowd at Shahid Minar", "july-revolution", "July Revolution", "People", "2024-12-31", d("1yTjWiMdpIaW2jQC_tf3f7IGrolQHZOmO"), false, false, "drive-1yTjWiMd"),
  p("Father and Child in the March", "july-revolution", "July Revolution", "People", "2024-12-31", d("1WCUoKs32HzeYoHEGYvXGLSjlwLjmV7X7"), false, false, "drive-1WCUoKs3"),
  p("Flags on the Rooftop", "july-revolution", "July Revolution", "People", "2026-12-01", d("1S_h1mfx_7OJ86HEEJpsRvJHgMJZhdBPR"), false, false, "drive-1S_h1mfx"),
  p("Two Flags Above the Trees", "july-revolution", "July Revolution", "People", "2024-12-31", d("1Nnao0CDFKYKG7n62ldiD4I2levfvTsXv"), false, false, "drive-1Nnao0CD"),
  p("Remembering Abu Sayed", "july-revolution", "July Revolution", "People", "2024-12-31", d("1cE_PGt7nbKhj47jZxFb-XJvn76OOI2Wv"), false, false, "drive-1cE_PGt7"),
  p("1971, 2024 — The Poster", "july-revolution", "July Revolution", "People", "2024-08-03", d("1UnG5zziJdvFITlknWRNLLI3bB9MR-Mij"), false, false, "drive-1UnG5zzi"),
  p("One Point, One Demand", "july-revolution", "July Revolution", "People", "2024-08-03", d("1n0Hrf9bS2dEqLi7SIajnS7fv2S4H8wAh"), false, false, "drive-1n0Hrf9b"),
  p("No More Bullets", "july-revolution", "July Revolution", "People", "2024-08-03", d("1jK4F3DYzLaf79PhwWz2aqTzW18gqafHY"), false, false, "drive-1jK4F3DY"),
  p("Voices From the Crowd", "july-revolution", "July Revolution", "People", "2024-12-31", d("1PPNDgqy33WV93nTcKmnOQrrGTKMlVTaD"), false, false, "drive-1PPNDgqy"),
  p("Raised Fists in the March", "july-revolution", "July Revolution", "People", "2024-08-03", d("1_iY4JQWl67sE33ut-B_igzUAClloStRf"), false, false, "drive-1_iY4JQW"),
  p("The Crowd Under the Metro Rail", "july-revolution", "July Revolution", "People", "2026-07-18", d("1gjnUbaF-2CePxddh59ddvIN_Nk7ifVIf"), false, false, "drive-1gjnUbaF"),
  p("Soldier on Duty at the University", "july-revolution", "July Revolution", "People", "2024-12-31", d("13pyMJLXN3Ba8PY27UZ9veXvbrCi0NYNG"), false, false, "drive-13pyMJLX"),
  p("The Street in Smoke", "july-revolution", "July Revolution", "People", "2026-07-18", d("19jS6DK2v5xg3ws_o40b0MVdg4ZQeNCmf"), false, false, "drive-19jS6DK2"),
  p("Smoke Columns Over the Street", "july-revolution", "July Revolution", "People", "2026-07-18", d("1jPn4WKJN_0Lkm2sYmCLmOiFkj00gibjH"), false, false, "drive-1jPn4WKJ"),
  p("Running Past the Fire", "july-revolution", "July Revolution", "People", "2026-12-01", d("1ifxIxijoGm5kdLfEMY2ZPDRbU2LNOfMA"), false, false, "drive-1ifxIxij"),
  p("Walking Into the Smoke", "july-revolution", "July Revolution", "People", "2026-07-18", d("1yyasvOGWDI_7Mwwy_g4K3c_i8fxKemNW"), false, false, "drive-1yyasvOG"),
  p("The Tear Gas Shell", "july-revolution", "July Revolution", "People", "2026-12-01", d("1vJ7f_Doxq1cnSpxAdLhOovmLLY2oRnsC"), false, false, "drive-1vJ7f_Do"),
  p("The Child's Placard", "july-revolution", "July Revolution", "People", "2024-12-31", d("1kr8XAntmSv7fVQ3SJHquS-q5WL0mRh6G"), false, false, "drive-1kr8XAnt"),
  p("The Monument Speaks", "july-revolution", "July Revolution", "People", "2024-08-03", d("1iL2BnnFdT-Vih4xyg8X5-hInllPo-KGV"), false, false, "drive-1iL2BnnF"),
];

export const SEED_STORE: StoreData = {
  photos: SEED_PHOTOS,
  districts: SEED_DISTRICTS,
  about: SEED_ABOUT,
};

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
