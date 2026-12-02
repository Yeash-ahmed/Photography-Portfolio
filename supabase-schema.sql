-- Yeash Ahmed Photography Portfolio — Supabase schema + seed data
-- Run in Supabase Dashboard > SQL Editor (New query). Safe to re-run: drops and recreates the portfolio tables.

create extension if not exists pgcrypto;

drop table if exists public.photos cascade;
drop table if exists public.districts cascade;
drop table if exists public.about cascade;

create table public.districts (
  slug text primary key,
  label text not null,
  sort int not null default 0
);

create table public.photos (
  id text primary key,
  title text not null,
  district text not null references public.districts(slug),
  location text not null,
  tag text not null,
  date date not null,
  src text not null,
  featured boolean not null default false,
  cover boolean not null default false,
  sort int not null default 0
);

create table public.about (
  id int primary key,
  name text not null,
  title text not null,
  bio text not null,
  portrait text not null,
  email text not null,
  instagram text not null,
  facebook text not null,
  youtube text not null default ''
);

alter table public.districts enable row level security;
alter table public.photos enable row level security;
alter table public.about enable row level security;

-- Public read for everyone; writes only for logged-in (admin) users.
-- NOTE: RLS policies alone are not enough — the anon/authenticated roles
-- also need table-level privileges, otherwise reads fail with 42501.
GRANT SELECT ON public.districts, public.photos, public.about TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.districts, public.photos, public.about TO authenticated;
create policy "public read" on public.districts for select using (true);
create policy "admin write" on public.districts for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "public read" on public.photos for select using (true);
create policy "admin write" on public.photos for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');
create policy "public read" on public.about for select using (true);
create policy "admin write" on public.about for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

insert into public.districts (slug, label, sort) values ('sylhet', 'Sylhet', 0);
insert into public.districts (slug, label, sort) values ('rangamati', 'Rangamati', 1);
insert into public.districts (slug, label, sort) values ('barguna', 'Barguna', 2);
insert into public.districts (slug, label, sort) values ('sitakunda', 'Sitakunda', 3);
insert into public.districts (slug, label, sort) values ('july-revolution', 'July Revolution', 4);

insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1P64t_pL', 'Walking the Green Railway', 'sylhet', 'Sylhet', 'People', '2026-06-19', 'https://drive.google.com/thumbnail?id=1P64t_pL_1S-XRyNLmPJJJwexNZLrvb2M&sz=w1600', false, true, 0);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1CkZHKIB', 'Tea Picker Under a Big Sky', 'sylhet', 'Sylhet', 'People', '2026-06-19', 'https://drive.google.com/thumbnail?id=1CkZHKIBV0mCrEM8zKQfDSddQ3_s7utgg&sz=w1600', false, false, 2);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-135tkTKm', 'Into the Flooded Forest', 'sylhet', 'Sylhet', 'Landscape', '2026-06-17', 'https://drive.google.com/thumbnail?id=135tkTKmBNr8VO8ic6buCntILIX-LmpzY&sz=w1600', false, false, 4);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1XxenXB-', 'Buffalo on the Riverbank', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1XxenXB-fl2bPl5k5OrmUfAi5slgNHxd4&sz=w1600', true, false, 5);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1bIYnDCX', 'Stones Balanced on the River', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1bIYnDCXq9v6x9IojkgELqZ_YMRGen_uh&sz=w1600', false, false, 6);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1AmCnekX', 'Hillside Town in Green', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1AmCnekXmnYaGE2epqM70mq0WRrFCfX9l&sz=w1600', false, false, 8);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-16Jwu82B', 'Evening Boat on the River', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=16Jwu82B8cl3_vKrbz1_ehpXx00KX-NMr&sz=w1600', false, false, 9);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1b1Iyr61', 'Evening Sky Over the River', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1b1Iyr61AXMLds63jwo_IcsyowzJZfzPR&sz=w1600', false, false, 10);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1XKB9lLH', 'Stones of the River Valley', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1XKB9lLHuy6LbzafH6JEi1y_3q0czjBWY&sz=w1600', false, false, 11);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1wOcwiCX', 'A Bird Above the Green Hills', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1wOcwiCXUEYO-KJifkWBgNbwhFSvdLLNC&sz=w1600', false, false, 12);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1Pc2cNH3', 'Bridge Across the Misty Valley', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1Pc2cNH3mrGzjQOLcsg8Qy40RczrjPJiE&sz=w1600', false, false, 13);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1BzoK8jy', 'Bridge Over the River Gorge', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1BzoK8jyaiGF6W2mDJ5cbD6kP99HuKMCo&sz=w1600', true, false, 14);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-13wyON8w', 'Red Truck on the Hill Bridge', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=13wyON8w79cjmCMy0hL1IDN7HVpxF6RRg&sz=w1600', false, false, 15);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1rJ4RyRz', 'The Lone Tree in the Field', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1rJ4RyRzQWgfyZuqr-5NyptLW0m_G_zbM&sz=w1600', false, false, 16);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1v3UXZsw', 'River Under Storm Clouds', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1v3UXZswx9ODjmYIT1ow1myGHzaiaH3Cb&sz=w1600', true, false, 17);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1wMeQqJo', 'A Seedling Among the Stones', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1wMeQqJoeFY286NK7653mL53_3baq7FmU&sz=w1600', false, false, 18);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1NfgHEIM', 'The Red-Canopy Boat', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1NfgHEIM8lGXoU1zSfzPBpq4b4D3shn2v&sz=w1600', false, false, 19);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1fPWbw8K', 'Path to the Green Hill', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1fPWbw8K7nnGahElHXEKUN0sGBTw9iSA_&sz=w1600', false, false, 20);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-19FkCcMx', 'A Child in the Clear Stream', 'sylhet', 'Sylhet', 'People', '2026-06-19', 'https://drive.google.com/thumbnail?id=19FkCcMxcMpXDUYoOalmZpCbN5BeEOgTN&sz=w1600', false, false, 21);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1HJcz8bw', 'The Lone Boatman', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1HJcz8bw7Qnh1MkUTN7ocDPofDiuumB8r&sz=w1600', false, false, 22);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1RD7uyiQ', 'Boats Waiting Out the Storm', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1RD7uyiQo0ZnczNqzDrrO8XiJ0znrB5CW&sz=w1600', false, false, 23);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1gt8Qt3D', 'Tea at Sunset', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1gt8Qt3DJ32LBSz1c22vX-c0G_Qj2Y_uE&sz=w1600', false, false, 24);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1by2L8bK', 'Tea Pickers in the Rain', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1by2L8bKuwwQWsD0h34Vv7ONa3X702rxI&sz=w1600', false, false, 25);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1XMEbpfo', 'The Old Banyan Tree', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1XMEbpfoZA_DO6pcXhDSUHLzMOTlRggZ3&sz=w1600', false, false, 26);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1PTuDWRy', 'Football on the Green Hill', 'sylhet', 'Sylhet', 'People', '2026-06-19', 'https://drive.google.com/thumbnail?id=1PTuDWRyzmuAt2HcAvVS4C61nd-p7nQbe&sz=w1600', false, false, 27);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1-I_tLtv', 'The Decorated Horse', 'sylhet', 'Sylhet', 'Landscape', '2026-06-19', 'https://drive.google.com/thumbnail?id=1-I_tLtvXB47cvkezWzbY2ed_y3ltVr19&sz=w1600', false, false, 28);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1DwylVIJ', 'Sunset Over the Lake', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1DwylVIJlGpQQvgazdgSETVxiSVpGM8n6&sz=w1600', false, false, 30);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-12WtVt4x', 'Passengers on the Lake Boat', 'rangamati', 'Rangamati', 'People', '2025-08-09', 'https://drive.google.com/thumbnail?id=12WtVt4xtx02N86p7aoHDQDUvnoznMbXK&sz=w1600', false, false, 31);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1gCm2RGV', 'The Golden Buddha on the Hill', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1gCm2RGVTK9X6OFPzNRvZX-Gfk1A7fj8l&sz=w1600', false, false, 32);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1nCaSgd3', 'The Big Boat on the Lake', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1nCaSgd32z9mvUgijYO-4fYpYSBojci4w&sz=w1600', true, false, 29);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1b24b7iN', 'A Small Boat in a Wide Lake', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1b24b7iNLEL-y3bkDMh5ObS-KkCgLZSJ8&sz=w1600', false, false, 33);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1h1XXvlG', 'Three Boats on the Lake', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1h1XXvlGKW1MfMbDEI1EARQFOQUy9kFVQ&sz=w1600', false, false, 34);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1OyLHBKb', 'Boat Loaded with Bananas', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1OyLHBKbw7RrZYPgSG-EpLNo-bwM8jo5C&sz=w1600', false, false, 35);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-15Qkfeyc', 'Tree Standing in the Lake', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=15Qkfeyc4SEnU29byqY_Dmv022ZsovPMU&sz=w1600', false, true, 36);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1kwTQf3Y', 'The Teal Boat at the Shore', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1kwTQf3Yz30Ah0NkI56tYC2oBeOScPVD_&sz=w1600', false, false, 37);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1ye1umu_', 'Boat Under the Big Tree', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1ye1umu_SQRr_pB_kysD2v_TPd3cA_7mE&sz=w1600', false, false, 38);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1203npON', 'Golden Hour by the Lake', 'rangamati', 'Rangamati', 'People', '2025-08-11', 'https://drive.google.com/thumbnail?id=1203npONSPI4tv8x3TbrnSDNSz_wMVp6X&sz=w1600', true, false, 39);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1ww5c9-V', 'Swings at Sunset', 'rangamati', 'Rangamati', 'People', '2025-08-08', 'https://drive.google.com/thumbnail?id=1ww5c9-VaHQmOdqh_yj6_CtGdzQhjSq6l&sz=w1600', false, false, 40);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1F1wadU5', 'The Winding Hill Road', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1F1wadU5g0VBWcE6sDurOog8taK_eT-G9&sz=w1600', false, false, 41);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1BTMc6sQ', 'Kingfisher Over the River', 'rangamati', 'Rangamati', 'Landscape', '2025-08-09', 'https://drive.google.com/thumbnail?id=1BTMc6sQQUYDAox80MbQU9ugR_4pt7pi7&sz=w1600', false, false, 42);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1Su0ivGc', 'The Wide River Between Hills', 'rangamati', 'Rangamati', 'Landscape', '2025-08-08', 'https://drive.google.com/thumbnail?id=1Su0ivGcZFnSkrJ7o9FKv-JIV1_RDWr4c&sz=w1600', false, false, 43);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1CUTpNhq', 'Bird on a Bare Branch at Dusk', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=1CUTpNhqLH7tLxSBbAoUXW1Zj28RW5E2D&sz=w1600', false, false, 45);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-15p1APBB', 'Sunset Through the Branches', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=15p1APBBO3PwGOZ_FobvfVI8qsdbNcAvS&sz=w1600', false, false, 46);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1HG30Uvy', 'The Leaning Tree in the Water', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=1HG30Uvy1mpl3J4OBILq84_KbHTRID6tY&sz=w1600', false, false, 47);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1LRr947b', 'Walking the Shore at Sunset', 'barguna', 'Barguna', 'People', '2026-09-05', 'https://drive.google.com/thumbnail?id=1LRr947bNcibJiUCFUkm0OySI3FfZl5Xa&sz=w1600', false, false, 48);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1e01bm1t', 'Trees Framing the Evening Boat', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=1e01bm1t-VYCP4QSa0hz39fVF8MpriWpM&sz=w1600', false, false, 49);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1_-PDyyl', 'A Bird on the Gnarled Branch', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=1_-PDyyl5M8vAsMzK0TQcsIHJckg1Zuug&sz=w1600', false, false, 50);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1pgwumjU', 'Mangroves Under a Fiery Sky', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=1pgwumjUy3w24kFgyt74A-x_FTvaIGU1L&sz=w1600', false, true, 51);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1ZQDoHRL', 'Evening on the Shore', 'barguna', 'Barguna', 'People', '2026-09-05', 'https://drive.google.com/thumbnail?id=1ZQDoHRLz5RKqFPLGKqbEzCFhtjpSymt4&sz=w1600', false, false, 52);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1QsP_td4', 'Green Mangroves at the Water''s Edge', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=1QsP_td4XGU_vrhu0rvRPEoMnQE_T021Y&sz=w1600', false, false, 53);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-13uvQ6cE', 'Two Geese Grazing by the Water', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=13uvQ6cEYq-4LgrNbnH20IxcBekpn5QNX&sz=w1600', false, false, 54);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-18GBadOP', 'Running Across the Green Field', 'barguna', 'Barguna', 'People', '2026-09-05', 'https://drive.google.com/thumbnail?id=18GBadOPB5bdQ4kRfLQHhYKtw9XgMGwnM&sz=w1600', false, false, 55);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1yAKIlB8', 'A Swing Under the Big Tree', 'barguna', 'Barguna', 'Landscape', '2026-09-05', 'https://drive.google.com/thumbnail?id=1yAKIlB8MR81CUWkrSqVz3KwcN3MIAW9U&sz=w1600', false, false, 44);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1AZDgmT8', 'Boating on the Green Lake', 'sitakunda', 'Sitakunda', 'Landscape', '2026-12-02', 'https://drive.google.com/thumbnail?id=1AZDgmT8zljoMXXGM3g5VyljD4EHMcBBO&sz=w1600', false, true, 56);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1MaJsIZA', 'Kayaks Lined Up at Sunset', 'sitakunda', 'Sitakunda', 'Landscape', '2026-12-02', 'https://drive.google.com/thumbnail?id=1MaJsIZA5wAYoX5_9Z0_xQGivfL_20xrG&sz=w1600', false, false, 57);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1RhCmw1A', 'Kayaking on the Calm Lake', 'sitakunda', 'Sitakunda', 'People', '2026-12-02', 'https://drive.google.com/thumbnail?id=1RhCmw1A2AgFxtgWJgIWDlNFM73OiRG23&sz=w1600', false, false, 58);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1DXG1g7J', 'Morning Trail Through the Green Hills', 'sitakunda', 'Sitakunda', 'Landscape', '2026-12-02', 'https://drive.google.com/thumbnail?id=1DXG1g7JsVY-jqSLVNICWH09jkFjYjjqU&sz=w1600', false, false, 59);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1H9ClLdI', 'Boats on the Blue Sea', 'sitakunda', 'Sitakunda', 'Landscape', '2026-12-02', 'https://drive.google.com/thumbnail?id=1H9ClLdIzoJRffBDnsQpbsz_8bEJ-XAOT&sz=w1600', false, false, 60);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1XeuvGhn', 'View From the Hilltop', 'sitakunda', 'Sitakunda', 'Landscape', '2024-06-03', 'https://drive.google.com/thumbnail?id=1XeuvGhnAFke-KnuCu-VGrEUAq7Q2HC0w&sz=w1600', false, false, 61);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1Hs-BhtG', 'Golden Light Through the Tall Trees', 'sitakunda', 'Sitakunda', 'Landscape', '2026-12-02', 'https://drive.google.com/thumbnail?id=1Hs-BhtG6Fv3loxBZ3U8IMxyKvPP-8vXO&sz=w1600', false, false, 62);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-14qGQyCJ', 'Waving the Flag Above the Crowd', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=14qGQyCJWP3jKobi0zyGuaRBUHS4B0dLu&sz=w1600', false, true, 63);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1ICq2CKh', 'Flag on the Pole, Against the Storm', 'july-revolution', 'July Revolution', 'People', '2024-08-03', 'https://drive.google.com/thumbnail?id=1ICq2CKhGDgNor4fmltYRf-i9UUKAaTnI&sz=w1600', false, false, 64);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-12O4QFwh', 'The March Under the Green Canopy', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=12O4QFwhhDsX_GTrjGb3xVTwmLrc0UcV_&sz=w1600', false, false, 65);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1yTjWiMd', 'The Crowd at Shahid Minar', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=1yTjWiMdpIaW2jQC_tf3f7IGrolQHZOmO&sz=w1600', false, false, 66);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1WCUoKs3', 'Father and Child in the March', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=1WCUoKs32HzeYoHEGYvXGLSjlwLjmV7X7&sz=w1600', false, false, 67);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1S_h1mfx', 'Flags on the Rooftop', 'july-revolution', 'July Revolution', 'People', '2026-12-01', 'https://drive.google.com/thumbnail?id=1S_h1mfx_7OJ86HEEJpsRvJHgMJZhdBPR&sz=w1600', false, false, 68);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1Nnao0CD', 'Two Flags Above the Trees', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=1Nnao0CDFKYKG7n62ldiD4I2levfvTsXv&sz=w1600', false, false, 69);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1cE_PGt7', 'Remembering Abu Sayed', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=1cE_PGt7nbKhj47jZxFb-XJvn76OOI2Wv&sz=w1600', false, false, 70);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1UnG5zzi', '1971, 2024 — The Poster', 'july-revolution', 'July Revolution', 'People', '2024-08-03', 'https://drive.google.com/thumbnail?id=1UnG5zziJdvFITlknWRNLLI3bB9MR-Mij&sz=w1600', false, false, 71);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1n0Hrf9b', 'One Point, One Demand', 'july-revolution', 'July Revolution', 'People', '2024-08-03', 'https://drive.google.com/thumbnail?id=1n0Hrf9bS2dEqLi7SIajnS7fv2S4H8wAh&sz=w1600', false, false, 72);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1jK4F3DY', 'No More Bullets', 'july-revolution', 'July Revolution', 'People', '2024-08-03', 'https://drive.google.com/thumbnail?id=1jK4F3DYzLaf79PhwWz2aqTzW18gqafHY&sz=w1600', false, false, 73);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1PPNDgqy', 'Voices From the Crowd', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=1PPNDgqy33WV93nTcKmnOQrrGTKMlVTaD&sz=w1600', false, false, 74);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1_iY4JQW', 'Raised Fists in the March', 'july-revolution', 'July Revolution', 'People', '2024-08-03', 'https://drive.google.com/thumbnail?id=1_iY4JQWl67sE33ut-B_igzUAClloStRf&sz=w1600', false, false, 75);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1gjnUbaF', 'The Crowd Under the Metro Rail', 'july-revolution', 'July Revolution', 'People', '2026-07-18', 'https://drive.google.com/thumbnail?id=1gjnUbaF-2CePxddh59ddvIN_Nk7ifVIf&sz=w1600', false, false, 76);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-13pyMJLX', 'Soldier on Duty at the University', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=13pyMJLXN3Ba8PY27UZ9veXvbrCi0NYNG&sz=w1600', false, false, 77);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-19jS6DK2', 'The Street in Smoke', 'july-revolution', 'July Revolution', 'People', '2026-07-18', 'https://drive.google.com/thumbnail?id=19jS6DK2v5xg3ws_o40b0MVdg4ZQeNCmf&sz=w1600', false, false, 78);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1jPn4WKJ', 'Smoke Columns Over the Street', 'july-revolution', 'July Revolution', 'People', '2026-07-18', 'https://drive.google.com/thumbnail?id=1jPn4WKJN_0Lkm2sYmCLmOiFkj00gibjH&sz=w1600', false, false, 79);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1ifxIxij', 'Running Past the Fire', 'july-revolution', 'July Revolution', 'People', '2026-12-01', 'https://drive.google.com/thumbnail?id=1ifxIxijoGm5kdLfEMY2ZPDRbU2LNOfMA&sz=w1600', false, false, 80);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1yyasvOG', 'Walking Into the Smoke', 'july-revolution', 'July Revolution', 'People', '2026-07-18', 'https://drive.google.com/thumbnail?id=1yyasvOGWDI_7Mwwy_g4K3c_i8fxKemNW&sz=w1600', false, false, 81);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1vJ7f_Do', 'The Tear Gas Shell', 'july-revolution', 'July Revolution', 'People', '2026-12-01', 'https://drive.google.com/thumbnail?id=1vJ7f_Doxq1cnSpxAdLhOovmLLY2oRnsC&sz=w1600', false, false, 82);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1kr8XAnt', 'The Child''s Placard', 'july-revolution', 'July Revolution', 'People', '2024-12-31', 'https://drive.google.com/thumbnail?id=1kr8XAntmSv7fVQ3SJHquS-q5WL0mRh6G&sz=w1600', false, false, 83);
insert into public.photos (id, title, district, location, tag, date, src, featured, cover, sort) values ('drive-1iL2BnnF', 'The Monument Speaks', 'july-revolution', 'July Revolution', 'People', '2024-08-03', 'https://drive.google.com/thumbnail?id=1iL2BnnFdT-Vih4xyg8X5-hInllPo-KGV&sz=w1600', false, false, 84);

insert into public.about (id, name, title, bio, portrait, email, instagram, facebook, youtube) values (1, 'Yeash Ahmed', 'Photographer & Visual Storyteller', 'Hi, I''m Yeash Ahmed — a photographer who loves capturing everyday moments through my lens. From quiet street corners to the open landscapes of nature, taking pictures is how I see the world and how I remember it.

I''m currently a student, and whenever I get time, I go out with my camera — chasing light, stories and small details most people walk past. This portfolio is a collection of those moments: street scenes, nature, and everything in between.', 'https://gfclqfjobqpznwxjbiwy.supabase.co/storage/v1/object/public/photos/about-yeash.jpg', 'yeashahmed23@gmail.com', 'https://www.instagram.com/_your_yeash_/', 'https://www.facebook.com/yeash.ahmed.75436', '');

-- Storage bucket for new admin uploads (existing photos stay on Drive URLs).
insert into storage.buckets (id, name, public) values ('photos', 'photos', true)
on conflict (id) do nothing;

create policy "photos public read" on storage.objects for select using (bucket_id = 'photos');
create policy "photos admin upload" on storage.objects for insert with check (bucket_id = 'photos' and auth.role() = 'authenticated');
create policy "photos admin update" on storage.objects for update using (bucket_id = 'photos' and auth.role() = 'authenticated');
create policy "photos admin delete" on storage.objects for delete using (bucket_id = 'photos' and auth.role() = 'authenticated');
