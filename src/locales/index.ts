import type { Locale, UiStrings } from "@/types/locales";
import deDE from "./de-DE/ui.json";
import enUS from "./en-US/ui.json";

export const locales = {
  "en-US": enUS,
  "de-DE": deDE,
} satisfies Record<string, UiStrings>;

export const localeCodes = Object.keys(locales) as Locale[];
