"use client";

import { useEffect } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/store";

export default function Lightbox({
  photos,
  index,
  onClose,
  onNavigate,
}: {
  photos: Photo[];
  index: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const photo = photos[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate((index - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") onNavigate((index + 1) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, photos.length, onClose, onNavigate]);

  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/95"
      onClick={onClose}
      role="dialog"
      aria-label="Photo viewer"
    >
      <div className="flex items-center justify-between px-4 py-4 text-sm text-neutral-300">
        <span>
          {index + 1} / {photos.length} — {photo.title}
        </span>
        <button
          aria-label="Close viewer"
          onClick={onClose}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-xl transition hover:bg-white/10"
        >
          ×
        </button>
      </div>
      <div
        className="relative flex-1"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={photo.src}
          alt={photo.title}
          fill
          sizes="100vw"
          className="object-contain"
        />
        <button
          aria-label="Previous photo"
          onClick={() => onNavigate((index - 1 + photos.length) % photos.length)}
          className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white transition hover:bg-black/90"
        >
          ‹
        </button>
        <button
          aria-label="Next photo"
          onClick={() => onNavigate((index + 1) % photos.length)}
          className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-2xl text-white transition hover:bg-black/90"
        >
          ›
        </button>
      </div>
      <div
        className="px-4 pb-6 pt-2 text-center text-sm text-neutral-400"
        onClick={(e) => e.stopPropagation()}
      >
        {photo.location} · {photo.tag} · {photo.date}
      </div>
    </div>
  );
}
