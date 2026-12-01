"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import HeroSlideshow from "@/components/HeroSlideshow";
import { usePortfolio } from "@/components/usePortfolio";
import { coverFor } from "@/lib/store";

export default function Home() {
  const { data } = usePortfolio();
  const { photos, districts, about } = data;

  const heroPhotos = photos.filter((p) => p.featured);
  const heroSlides = heroPhotos.length > 0 ? heroPhotos : photos.slice(0, 5);

  return (
    <main className="min-h-screen bg-[#0d0e11] text-[#f2f3f5]">
      <Navbar />

      {/* 1 — Hero: fullscreen slideshow of random landscape photos */}
      <HeroSlideshow photos={heroSlides} />

      {/* 2 — Explore by Place: large 2-column grid cards */}
      <section id="places" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-[11px] tracking-[0.35em] text-[#d6a45b]">
          EXPLORE BY PLACE
        </p>
        <h2
          className="mt-2 text-3xl text-white sm:text-4xl"
          style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
        >
          Where I&apos;ve been
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-400">
          Every district is a chapter. Tap a card to see all the photos from
          that place.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {districts.map((district) => {
            const cover = coverFor(district.slug, photos);
            if (!cover) return null;
            return (
              <Link
                key={district.slug}
                href={`/place/${district.slug}`}
                className="group relative block h-64 overflow-hidden rounded-2xl sm:h-80"
              >
                <Image
                  src={cover.src}
                  alt={district.label}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <h3 className="text-3xl font-extrabold tracking-tight text-white drop-shadow sm:text-4xl">
                    {district.label}
                  </h3>
                  <p className="mt-1 text-xs tracking-widest text-neutral-300">
                    {cover.location} · View photos →
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3 — About Me: LAST, big and full — nothing hidden behind a button */}
      <section id="about" className="border-t border-white/10 bg-[#141519]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-[11px] tracking-[0.35em] text-[#d6a45b]">ABOUT ME</p>
          <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2 md:items-start">
            <div>
              <h2
                className="text-4xl leading-tight text-white sm:text-5xl"
                style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
              >
                {about.name}
              </h2>
              <p className="mt-2 text-sm tracking-widest text-[#d6a45b]">
                {about.title}
              </p>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-neutral-300">
                {about.bio.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-8">
                <p className="text-[11px] tracking-[0.3em] text-neutral-500">
                  FIND ME
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={about.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-[#d6a45b] hover:text-[#d6a45b]"
                  >
                    Instagram
                  </a>
                  <a
                    href={about.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-[#d6a45b] hover:text-[#d6a45b]"
                  >
                    Facebook
                  </a>
                  {about.youtube && (
                    <a
                      href={about.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/20 px-4 py-2 text-sm transition hover:border-[#d6a45b] hover:text-[#d6a45b]"
                    >
                      YouTube
                    </a>
                  )}
                </div>
                <p className="mt-4 text-sm text-neutral-400">
                  Email:{" "}
                  <a
                    href={`mailto:${about.email}`}
                    className="text-[#d6a45b] underline-offset-4 hover:underline"
                  >
                    {about.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl">
              <Image
                src={about.portrait}
                alt={about.name}
                width={600}
                height={750}
                sizes="(max-width: 768px) 100vw, 400px"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-6 text-center text-xs tracking-widest text-neutral-500">
        © {new Date().getFullYear()} {about.name} — Photography Portfolio
      </footer>
    </main>
  );
}
