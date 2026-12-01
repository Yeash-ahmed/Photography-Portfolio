"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Lightbox from "@/components/Lightbox";
import { usePortfolio } from "@/components/usePortfolio";
import { TAGS, districtLabel, type Tag } from "@/lib/store";

export default function PlacePage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const { data } = usePortfolio();
  const { photos, districts } = data;

  const [tag, setTag] = useState<"All" | Tag>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const label = districtLabel(districts, slug);
  const placePhotos = useMemo(
    () => photos.filter((p) => p.district === slug),
    [photos, slug],
  );
  const filtered = useMemo(
    () => (tag === "All" ? placePhotos : placePhotos.filter((p) => p.tag === tag)),
    [placePhotos, tag],
  );
  const availableTags = useMemo(
    () => TAGS.filter((t) => placePhotos.some((p) => p.tag === t)),
    [placePhotos],
  );

  return (
    <main className="min-h-screen bg-[#0d0e11] text-[#f2f3f5]">
      <Navbar />

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <Link
          href="/#places"
          className="text-sm text-[#d6a45b] underline-offset-4 hover:underline"
        >
          ← Back to all places
        </Link>
        <h1
          className="mt-4 text-5xl text-white sm:text-6xl"
          style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
        >
          {label}
        </h1>
        <p className="mt-2 text-sm text-neutral-400">
          {placePhotos.length} {placePhotos.length === 1 ? "photo" : "photos"}
        </p>

        {availableTags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {(["All", ...availableTags] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTag(t)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  tag === t
                    ? "bg-[#d6a45b] font-semibold text-[#0d0e11]"
                    : "border border-white/20 text-neutral-300 hover:border-[#d6a45b] hover:text-[#d6a45b]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <p className="mt-10 text-neutral-400">
            No photos here yet — add some from{" "}
            <Link href="/admin" className="text-[#d6a45b] underline">
              /admin
            </Link>
            .
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((photo, i) => (
              <button
                key={photo.id}
                onClick={() => setLightboxIndex(i)}
                className="group relative block h-64 overflow-hidden rounded-xl text-left"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-semibold text-white">{photo.title}</p>
                  <p className="text-xs text-neutral-300">
                    {photo.location} · {photo.tag} · {photo.date}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {lightboxIndex !== null && (
        <Lightbox
          photos={filtered}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </main>
  );
}
