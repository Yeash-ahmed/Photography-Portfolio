"use client";

import { useCallback, useEffect, useState } from "react";
import {
  loadStore,
  saveStore,
  SEED_STORE,
  type AboutInfo,
  type Photo,
  type StoreData,
} from "@/lib/store";

/** Loads the portfolio from localStorage (seed data on first visit) and
 *  keeps every page in sync. All edits persist immediately. */
export function usePortfolio() {
  const [data, setData] = useState<StoreData>(SEED_STORE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setData(loadStore());
    setLoaded(true);
  }, []);

  const update = useCallback((next: StoreData) => {
    setData(next);
    saveStore(next);
  }, []);

  const addPhoto = useCallback(
    (photo: Photo) => update({ ...data, photos: [photo, ...data.photos] }),
    [data, update],
  );

  const deletePhoto = useCallback(
    (id: string) =>
      update({ ...data, photos: data.photos.filter((p) => p.id !== id) }),
    [data, update],
  );

  const updatePhoto = useCallback(
    (id: string, patch: Partial<Photo>) =>
      update({
        ...data,
        photos: data.photos.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      }),
    [data, update],
  );

  const updateAbout = useCallback(
    (about: AboutInfo) => update({ ...data, about }),
    [data, update],
  );

  const resetAll = useCallback(() => update(SEED_STORE), [update]);

  return { data, loaded, update, addPhoto, deletePhoto, updatePhoto, updateAbout, resetAll };
}
