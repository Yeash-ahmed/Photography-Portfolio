"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  SEED_STORE,
  type AboutInfo,
  type District,
  type Photo,
  type StoreData,
} from "@/lib/store";

/** Loads the portfolio from Supabase (seed data as fallback if the fetch
 *  fails) and writes every admin edit back to Supabase, so all visitors
 *  see the same photos. */
export function usePortfolio() {
  const [data, setData] = useState<StoreData>(SEED_STORE);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [districtsRes, photosRes, aboutRes] = await Promise.all([
        supabase.from("districts").select("slug, label").order("sort"),
        supabase.from("photos").select("*").order("sort"),
        supabase.from("about").select("*").eq("id", 1).single(),
      ]);
      if (cancelled) return;
      if (districtsRes.error || photosRes.error || aboutRes.error) {
        setError("Could not reach the database — showing saved photos.");
        setLoaded(true);
        return;
      }
      setData({
        districts: districtsRes.data as District[],
        photos: (photosRes.data as Photo[]).map((p) => ({ ...p, date: String(p.date).slice(0, 10) })),
        about: aboutRes.data as AboutInfo,
      });
      setLoaded(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const addDistrict = useCallback(async (district: District) => {
    const { error: err } = await supabase.from("districts").insert(district);
    if (err) {
      setError(err.message);
      return false;
    }
    setData((prev) => ({ ...prev, districts: [...prev.districts, district] }));
    return true;
  }, []);

  const addPhoto = useCallback(async (photo: Photo) => {
    const { error: err } = await supabase.from("photos").insert({
      ...photo,
      sort: Date.now(),
    });
    if (err) {
      setError(err.message);
      return false;
    }
    setData((prev) => ({ ...prev, photos: [photo, ...prev.photos] }));
    return true;
  }, []);

  const deletePhoto = useCallback(async (id: string) => {
    const { error: err } = await supabase.from("photos").delete().eq("id", id);
    if (err) {
      setError(err.message);
      return false;
    }
    setData((prev) => ({ ...prev, photos: prev.photos.filter((p) => p.id !== id) }));
    return true;
  }, []);

  const updatePhoto = useCallback(async (id: string, patch: Partial<Photo>) => {
    if (patch.cover === true) {
      const target = (await supabase.from("photos").select("district").eq("id", id).single()).data;
      if (target) {
        await supabase
          .from("photos")
          .update({ cover: false })
          .eq("district", (target as { district: string }).district);
      }
    }
    const { error: err } = await supabase.from("photos").update(patch).eq("id", id);
    if (err) {
      setError(err.message);
      return false;
    }
    setData((prev) => {
      const district = prev.photos.find((x) => x.id === id)?.district;
      return {
        ...prev,
        photos: prev.photos.map((p) => {
          if (patch.cover === true && p.district === district) {
            return { ...p, cover: p.id === id };
          }
          return p.id === id ? { ...p, ...patch } : p;
        }),
      };
    });
    return true;
  }, []);

  /** Move a photo up / down one step, or to the start of its district grid.
   *  Order is stored in the `sort` column, so the change is live for all
   *  visitors right away — no code edit needed. */
  const movePhoto = useCallback(
    async (id: string, dir: "up" | "down" | "top") => {
      const photo = data.photos.find((p) => p.id === id);
      if (!photo) return false;
      const siblings = data.photos
        .filter((p) => p.district === photo.district)
        .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
      const idx = siblings.findIndex((p) => p.id === id);
      let next: Photo[];
      if (dir === "top") {
        if (idx === 0) return true;
        const newSort = (siblings[0].sort ?? 0) - 1;
        const { error: err } = await supabase
          .from("photos")
          .update({ sort: newSort })
          .eq("id", id);
        if (err) {
          setError(err.message);
          return false;
        }
        next = data.photos
          .map((p) => (p.id === id ? { ...p, sort: newSort } : p))
          .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
      } else {
        const swapWith = dir === "up" ? siblings[idx - 1] : siblings[idx + 1];
        if (!swapWith) return true;
        const aSort = photo.sort ?? 0;
        const bSort = swapWith.sort ?? 0;
        const { error: err1 } = await supabase
          .from("photos")
          .update({ sort: bSort })
          .eq("id", id);
        if (err1) {
          setError(err1.message);
          return false;
        }
        const { error: err2 } = await supabase
          .from("photos")
          .update({ sort: aSort })
          .eq("id", swapWith.id);
        if (err2) {
          setError(err2.message);
          return false;
        }
        next = data.photos.map((p) =>
          p.id === id
            ? { ...p, sort: bSort }
            : p.id === swapWith.id
              ? { ...p, sort: aSort }
              : p,
        );
      }
      setData((prev) => ({ ...prev, photos: next }));
      return true;
    },
    [data],
  );

  const updateAbout = useCallback(async (about: AboutInfo) => {
    const { error: err } = await supabase.from("about").upsert({ ...about, id: 1 });
    if (err) {
      setError(err.message);
      return false;
    }
    setData((prev) => ({ ...prev, about }));
    return true;
  }, []);

  const resetAll = useCallback(async () => {
    await supabase.from("photos").delete().neq("id", "");
    await supabase.from("districts").delete().neq("slug", "");
    await supabase.from("districts").insert(SEED_STORE.districts);
    await supabase.from("photos").insert(
      SEED_STORE.photos.map((p, i) => ({ ...p, sort: i })),
    );
    await supabase.from("about").upsert({ ...SEED_STORE.about, id: 1 });
    setData(SEED_STORE);
  }, []);

  return { data, loaded, error, addDistrict, addPhoto, deletePhoto, updatePhoto, movePhoto, updateAbout, resetAll };
}
