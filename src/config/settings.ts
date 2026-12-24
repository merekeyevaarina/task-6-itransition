import type { Settings } from "@/types/settings";

export const AVERAGE_LIMITS = { min: 0, max: 10, step: 0.1 } as const;

export const MAX_SEED_LENGTH = 20;

export const DEFAULT_SETTINGS: Settings = {
  locale: "en-US",
  seed: "58933423",
  likes: 3,
  reviews: 3,
  view: "table",
};
