import type { locales } from "@/locales";
import type enUS from "@/locales/en-US/ui.json";

export type UiStrings = typeof enUS;

export type Locale = keyof typeof locales;
