"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Mountain Emblem logo — public Drive file, served via Drive thumbnail URL.
const LOGO_URL =
  "https://drive.google.com/thumbnail?id=10t3LXXNVvK6C0QTUcpwBDbgNWCgh4puW&sz=w200";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#places", label: "Places" },
  { href: "/#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0d0e11]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
          <Image
            src={LOGO_URL}
            alt="Yeash Ahmed logo"
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 rounded-full object-cover sm:h-10 sm:w-10"
          />
          <span className="whitespace-nowrap text-xs font-bold tracking-[0.18em] text-white sm:text-sm sm:tracking-[0.25em]">
            YEASH AHMED
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 text-sm tracking-widest text-neutral-400 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="transition hover:text-white">
              {l.label}
            </Link>
          ))}
          <Link
            href="/admin"
            className="rounded-full border border-white/20 px-3 py-1 text-[11px] tracking-widest transition hover:border-[#d6a45b] hover:text-[#d6a45b]"
          >
            Admin
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 text-white md:hidden"
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-full bg-white transition-transform ${
                open ? "translate-y-[5.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[5.5px] h-px w-full bg-white transition-opacity ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-full bg-white transition-transform ${
                open ? "-translate-y-[5.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <nav className="border-t border-white/10 bg-[#0d0e11] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1 text-sm tracking-widest text-neutral-300">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded px-2 py-2 transition hover:bg-white/5 hover:text-white"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-full border border-white/20 px-3 py-2 text-center text-[11px] tracking-widest transition hover:border-[#d6a45b] hover:text-[#d6a45b]"
            >
              Admin
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
