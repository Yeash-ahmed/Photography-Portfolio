"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0d0e11]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-sm font-bold tracking-[0.25em] text-white">
          YEASH AHMED
        </Link>
        <nav className="flex items-center gap-5 text-xs tracking-widest text-neutral-400 sm:gap-8 sm:text-sm">
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <Link href="/#places" className="transition hover:text-white">
            Places
          </Link>
          <a href="/#about" className="transition hover:text-white">
            About
          </a>
          <Link
            href="/admin"
            className="rounded-full border border-white/20 px-3 py-1 text-[11px] tracking-widest transition hover:border-[#d6a45b] hover:text-[#d6a45b]"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
