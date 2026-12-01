"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/store";

export default function HeroSlideshow({ photos }: { photos: Photo[] }) {
  const slides = photos.length > 0 ? photos : [];
  const [index, setIndex] = useState(0);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (slides.length === 0) return;
      setIndex((i) => (i + dir + slides.length) % slides.length);
    },
    [slides.length],
  );

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => go(1), 5000);
    return () => clearInterval(t);
  }, [go, slides.length, index]);

  if (slides.length === 0) {
    return (
      <section className="flex h-[70vh] items-center justify-center bg-[#141519]">
        <p className="text-neutral-400">No hero photos yet — add some from /admin.</p>
      </section>
    );
  }

  const current = slides[index];

  return (
    <section className="relative h-[78vh] min-h-[480px] w-full overflow-hidden bg-black">
      {slides.map((photo, i) => (
        <div
          key={photo.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={photo.src}
            alt={photo.title}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

      {/* Title overlay */}
      <div className="absolute bottom-16 left-0 right-0 mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-[11px] tracking-[0.35em] text-[#d6a45b]">
          PHOTOGRAPHY — BANGLADESH
        </p>
        <h1
          className="mt-3 text-5xl leading-none text-white sm:text-7xl"
          style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
        >
          Photography
          <br />
          <em className="text-[#d6a45b]">with Yeash</em>
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-neutral-300 sm:text-base">
          {current.title} — {current.location}
        </p>
      </div>

      {/* Prev / next arrows */}
      <button
        aria-label="Previous photo"
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-2xl text-white transition hover:bg-black/80 sm:left-6"
      >
        ‹
      </button>
      <button
        aria-label="Next photo"
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-2xl text-white transition hover:bg-black/80 sm:right-6"
      >
        ›
      </button>

      {/* Dots + counter */}
      <div className="absolute bottom-5 left-0 right-0 flex items-center justify-center gap-2">
        {slides.map((photo, i) => (
          <button
            key={photo.id}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-8 bg-[#d6a45b]" : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
        <span className="ml-3 text-xs tracking-widest text-white/70">
          {index + 1} / {slides.length}
        </span>
      </div>
    </section>
  );
}
