import type { Locale } from "@/types/locales";

export type ViewMode = "table" | "gallery";

export type Settings = {
  locale: Locale;
  seed: string;
  likes: number;
  reviews: number;
  view: ViewMode;
};
