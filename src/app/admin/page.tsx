"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { usePortfolio } from "@/components/usePortfolio";
import { publicPhotoUrl, supabase } from "@/lib/supabase";
import {
  TAGS,
  districtLabel,
  slugify,
  type Photo,
  type Tag,
} from "@/lib/store";

const inputCls =
  "w-full rounded-lg border border-white/15 bg-[#0d0e11] px-3 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-[#d6a45b] focus:outline-none";
const labelCls = "mb-1 block text-xs tracking-widest text-neutral-400";
const btnGold =
  "rounded-full bg-[#d6a45b] px-5 py-2 text-sm font-semibold text-[#0d0e11] transition hover:opacity-90";
const btnGhost =
  "rounded-full border border-white/20 px-4 py-1.5 text-xs transition hover:border-[#d6a45b] hover:text-[#d6a45b]";

export default function AdminPage() {
  const { data, loaded, error, addDistrict, addPhoto, deletePhoto, updatePhoto, movePhoto, updateAbout, resetAll } =
    usePortfolio();
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [loginError, setLoginError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  // Add-photo form
  const [title, setTitle] = useState("");
  const [district, setDistrict] = useState("sylhet");
  const [newDistrict, setNewDistrict] = useState("");
  const [location, setLocation] = useState("");
  const [tag, setTag] = useState<Tag>("Landscape");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [src, setSrc] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [featured, setFeatured] = useState(false);
  const [cover, setCover] = useState(false);

  // About form (local draft, saved with Save button)
  const [aboutDraft, setAboutDraft] = useState(data.about);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setLoggedIn(!!session);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setLoggedIn(!!session);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    setAboutDraft(data.about);
  }, [data.about, loaded]);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const { error: err } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: pass,
    });
    if (err) {
      setLoginError(err.message);
    } else {
      setLoggedIn(true);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setLoggedIn(false);
  };

  const handleFile = (f: File | undefined) => {
    if (!f) return;
    setFile(f);
    setSrc(URL.createObjectURL(f));
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !src.trim()) {
      flash("Add a photo first — upload a file or paste an image URL.");
      return;
    }
    setSaving(true);
    let photoSrc = src.trim();
    if (file) {
      const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
      const { error: uploadErr } = await supabase.storage.from("photos").upload(path, file);
      if (uploadErr) {
        flash(`Upload failed: ${uploadErr.message}`);
        setSaving(false);
        return;
      }
      photoSrc = publicPhotoUrl(path);
    }
    let districtSlug = district;
    let districts = data.districts;
    if (district === "__new__") {
      if (!newDistrict.trim()) {
        flash("Type the new district name first.");
        setSaving(false);
        return;
      }
      districtSlug = slugify(newDistrict.trim());
      if (!districts.some((d) => d.slug === districtSlug)) {
        const ok = await addDistrict({ slug: districtSlug, label: newDistrict.trim() });
        if (!ok) {
          flash("Could not add the district — try again.");
          setSaving(false);
          return;
        }
        districts = [...districts, { slug: districtSlug, label: newDistrict.trim() }];
      }
    }
    const photo: Photo = {
      id: `photo-${Date.now()}`,
      title: title.trim() || "Untitled",
      district: districtSlug,
      location: location.trim() || districtLabel(districts, districtSlug),
      tag,
      date,
      src: photoSrc,
      featured,
      cover,
    };
    const ok = await addPhoto(photo);
    if (!ok) {
      flash("Could not add the photo — try again.");
      setSaving(false);
      return;
    }
    // If this is the new cover, unset cover on other photos in the district.
    if (cover) {
      await updatePhoto(photo.id, { cover: true });
    }
    setTitle("");
    setNewDistrict("");
    setLocation("");
    setSrc("");
    setFile(null);
    setFeatured(false);
    setCover(false);
    setSaving(false);
    flash(`Added “${photo.title}” to ${districtLabel(districts, districtSlug)}.`);
  };

  const setAsCover = async (photo: Photo) => {
    await updatePhoto(photo.id, { cover: true });
    flash(`“${photo.title}” is now the cover of ${districtLabel(data.districts, photo.district)}.`);
  };

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#0d0e11] text-white">
        <Navbar />
        <p className="p-10 text-neutral-400">Loading…</p>
      </main>
    );
  }

  if (!loggedIn) {
    return (
      <main className="min-h-screen bg-[#0d0e11] text-[#f2f3f5]">
        <Navbar />
        <section className="mx-auto max-w-md px-4 py-16">
          <h1
            className="text-4xl text-white"
            style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
          >
            Admin Login
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Only Yeash can manage the portfolio. Sign in with your Supabase
            account email and password.
          </p>
          <form onSubmit={handleLogin} className="mt-8 space-y-4">
            <div>
              <label className={labelCls} htmlFor="admin-email">
                EMAIL
              </label>
              <input
                id="admin-email"
                type="email"
                className={inputCls}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="admin-pass">
                PASSWORD
              </label>
              <input
                id="admin-pass"
                type="password"
                className={inputCls}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                autoComplete="current-password"
              />
            </div>
            {loginError && <p className="text-sm text-red-400">{loginError}</p>}
            <button type="submit" className={btnGold}>
              Log in
            </button>
          </form>
          <Link href="/" className="mt-4 inline-block text-sm text-[#d6a45b] underline-offset-4 hover:underline">
            ← Back to the portfolio
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0d0e11] text-[#f2f3f5]">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1
              className="text-4xl text-white"
              style={{ fontFamily: "var(--font-serif), Georgia, serif" }}
            >
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-neutral-400">
              {data.photos.length} photos · {data.districts.length} places ·{" "}
              {data.photos.filter((p) => p.featured).length} in the hero slideshow
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/" className={btnGhost}>
              View site →
            </Link>
            <button onClick={handleLogout} className={btnGhost}>
              Log out
            </button>
          </div>
        </div>

        {notice && (
          <p className="mt-6 rounded-lg border border-[#d6a45b]/40 bg-[#d6a45b]/10 px-4 py-3 text-sm text-neutral-200">
            {notice}
          </p>
        )}
        {error && (
          <p className="mt-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </p>
        )}

        {/* Add photo */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#141519] p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-white">Add a photo</h2>
          <form onSubmit={handleAddPhoto} className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelCls}>PHOTO FILE (OR PASTE AN IMAGE URL BELOW)</label>
              <input
                type="file"
                accept="image/*"
                className="w-full text-sm text-neutral-300"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="photo-src">
                IMAGE URL
              </label>
              <input
                id="photo-src"
                className={inputCls}
                value={src}
                onChange={(e) => setSrc(e.target.value)}
                placeholder="https://images.unsplash.com/… or uploaded file"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="photo-title">
                TITLE
              </label>
              <input
                id="photo-title"
                className={inputCls}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Fog Over the Tea Hills"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="photo-location">
                LOCATION NAME
              </label>
              <input
                id="photo-location"
                className={inputCls}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Sylhet"
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="photo-district">
                DISTRICT / PLACE
              </label>
              <select
                id="photo-district"
                className={inputCls}
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
              >
                {data.districts.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.label}
                  </option>
                ))}
                <option value="__new__">+ Add a new district…</option>
              </select>
              {district === "__new__" && (
                <input
                  className={`${inputCls} mt-2`}
                  value={newDistrict}
                  onChange={(e) => setNewDistrict(e.target.value)}
                  placeholder="New district name, e.g. Bandarban"
                />
              )}
            </div>
            <div>
              <label className={labelCls} htmlFor="photo-tag">
                TAG
              </label>
              <select
                id="photo-tag"
                className={inputCls}
                value={tag}
                onChange={(e) => setTag(e.target.value as Tag)}
              >
                {TAGS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="photo-date">
                DATE
              </label>
              <input
                id="photo-date"
                type="date"
                className={inputCls}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <label className="flex items-center gap-2 text-sm text-neutral-300">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-[#d6a45b]"
                />
                Featured in hero slideshow
              </label>
              <label className="flex items-center gap-2 text-sm text-neutral-300">
                <input
                  type="checkbox"
                  checked={cover}
                  onChange={(e) => setCover(e.target.checked)}
                  className="h-4 w-4 accent-[#d6a45b]"
                />
                District cover photo
              </label>
            </div>
            {src && (
              <div className="sm:col-span-2">
                <p className={labelCls}>PREVIEW</p>
                <div className="relative h-48 w-full max-w-md overflow-hidden rounded-xl">
                  <Image src={src} alt="Preview" fill className="object-cover" unoptimized />
                </div>
              </div>
            )}
            <div className="sm:col-span-2">
              <button type="submit" className={btnGold} disabled={saving}>
                {saving ? "Adding…" : "Add photo"}
              </button>
            </div>
          </form>
        </div>

        {/* All photos */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#141519] p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-white">All photos</h2>
          <p className="mt-1 text-sm text-neutral-400">
            ↑ ↓ moves a photo one step in its district grid, Top moves it to
            the start. The order updates live for all visitors.
          </p>
          <div className="mt-5 space-y-3">
            {data.photos.map((photo) => (
              <div
                key={photo.id}
                className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 p-3"
              >
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
                  <Image src={photo.src} alt={photo.title} fill className="object-cover" unoptimized />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-white">{photo.title}</p>
                  <p className="text-xs text-neutral-400">
                    {districtLabel(data.districts, photo.district)} · {photo.location} ·{" "}
                    {photo.tag} · {photo.date}
                  </p>
                  <p className="mt-1 text-xs">
                    {photo.featured && (
                      <span className="mr-2 rounded-full bg-[#d6a45b]/20 px-2 py-0.5 text-[#d6a45b]">
                        Hero
                      </span>
                    )}
                    {photo.cover && (
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-neutral-300">
                        Cover
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => movePhoto(photo.id, "up")}
                    className={btnGhost}
                    aria-label={`Move ${photo.title} up`}
                    title="Move up in its district"
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => movePhoto(photo.id, "down")}
                    className={btnGhost}
                    aria-label={`Move ${photo.title} down`}
                    title="Move down in its district"
                  >
                    ↓
                  </button>
                  <button
                    onClick={() => movePhoto(photo.id, "top")}
                    className={btnGhost}
                    aria-label={`Move ${photo.title} to the start`}
                    title="Move to the start of its district"
                  >
                    Top
                  </button>
                  <select
                    aria-label={`Move ${photo.title} to another district`}
                    className="rounded-full border border-white/20 bg-[#0d0e11] px-3 py-1.5 text-xs text-white"
                    value={photo.district}
                    onChange={(e) => updatePhoto(photo.id, { district: e.target.value })}
                  >
                    {data.districts.map((d) => (
                      <option key={d.slug} value={d.slug}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => updatePhoto(photo.id, { featured: !photo.featured })}
                    className={btnGhost}
                  >
                    {photo.featured ? "Remove from hero" : "Add to hero"}
                  </button>
                  {!photo.cover && (
                    <button onClick={() => setAsCover(photo)} className={btnGhost}>
                      Set as cover
                    </button>
                  )}
                  <button
                    onClick={async () => {
                      if (window.confirm(`Delete “${photo.title}”?`)) {
                        await deletePhoto(photo.id);
                        flash(`Deleted “${photo.title}”.`);
                      }
                    }}
                    className="rounded-full border border-red-500/50 px-4 py-1.5 text-xs text-red-400 transition hover:bg-red-500/10"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {data.photos.length === 0 && (
              <p className="text-sm text-neutral-400">No photos yet — add your first one above.</p>
            )}
          </div>
        </div>

        {/* About editor */}
        <div className="mt-8 rounded-2xl border border-white/10 bg-[#141519] p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-white">Edit About Me</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="about-name">
                NAME
              </label>
              <input
                id="about-name"
                className={inputCls}
                value={aboutDraft.name}
                onChange={(e) => setAboutDraft({ ...aboutDraft, name: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="about-title">
                TITLE
              </label>
              <input
                id="about-title"
                className={inputCls}
                value={aboutDraft.title}
                onChange={(e) => setAboutDraft({ ...aboutDraft, title: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls} htmlFor="about-bio">
                BIO (BLANK LINE = NEW PARAGRAPH)
              </label>
              <textarea
                id="about-bio"
                rows={6}
                className={inputCls}
                value={aboutDraft.bio}
                onChange={(e) => setAboutDraft({ ...aboutDraft, bio: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="about-portrait">
                PORTRAIT PHOTO URL
              </label>
              <input
                id="about-portrait"
                className={inputCls}
                value={aboutDraft.portrait}
                onChange={(e) => setAboutDraft({ ...aboutDraft, portrait: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="about-email">
                EMAIL
              </label>
              <input
                id="about-email"
                className={inputCls}
                value={aboutDraft.email}
                onChange={(e) => setAboutDraft({ ...aboutDraft, email: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="about-instagram">
                INSTAGRAM URL
              </label>
              <input
                id="about-instagram"
                className={inputCls}
                value={aboutDraft.instagram}
                onChange={(e) => setAboutDraft({ ...aboutDraft, instagram: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="about-facebook">
                FACEBOOK URL
              </label>
              <input
                id="about-facebook"
                className={inputCls}
                value={aboutDraft.facebook}
                onChange={(e) => setAboutDraft({ ...aboutDraft, facebook: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls} htmlFor="about-youtube">
                YOUTUBE URL
              </label>
              <input
                id="about-youtube"
                className={inputCls}
                value={aboutDraft.youtube}
                onChange={(e) => setAboutDraft({ ...aboutDraft, youtube: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <button
                onClick={async () => {
                  const ok = await updateAbout(aboutDraft);
                  flash(
                    ok
                      ? "About Me updated — it is live on the home page now."
                      : "Could not save — try again.",
                  );
                }}
                className={btnGold}
              >
                Save About Me
              </button>
            </div>
          </div>
        </div>

        {/* Danger zone */}
        <div className="mt-8 rounded-2xl border border-red-500/30 bg-red-500/5 p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-red-300">Reset to original data</h2>
          <p className="mt-1 text-sm text-neutral-400">
            Restores the original 56 photos, 3 districts and the default
            About text. Your admin edits will be lost.
          </p>
          <button
            onClick={() => {
              if (window.confirm("Reset everything back to the original data?")) {
                resetAll();
                flash("Original data restored.");
              }
            }}
            className="mt-4 rounded-full border border-red-500/50 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
          >
            Reset to demo data
          </button>
        </div>
      </section>
    </main>
  );
}
