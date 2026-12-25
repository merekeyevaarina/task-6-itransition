"use client";

import { useEffect, useMemo } from "react";
import { REQUEST_DEBOUNCE_MS } from "@/config/catalog";
import { scrollToTop } from "@/lib/utils/scrollToTop";
import type { MovieCatalogProps } from "@/types/components";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { GalleryView } from "./GalleryView";
import { TableView } from "./TableView";
import styles from "./Movies.module.css";

export function MovieCatalog({ settings }: MovieCatalogProps) {
  const { locale, seed, likes, reviews, view } = settings;
  const current = useMemo(
    () => ({ locale, seed: seed || "0", likes, reviews }),
    [locale, seed, likes, reviews],
  );
  const filters = useDebouncedValue(current, REQUEST_DEBOUNCE_MS);
  const key = Object.values(filters).join(":");
  const View = view === "table" ? TableView : GalleryView;

  useEffect(() => {
    scrollToTop();
  }, [key, view]);

  return (
    <main className={styles.catalog}>
      <View key={key} filters={filters} />
    </main>
  );
}
