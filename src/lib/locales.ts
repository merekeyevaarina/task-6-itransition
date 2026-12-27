import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { LocaleOption } from "@/types/locale";

const LOCALES_DIR = path.join(process.cwd(), "src", "locales");

export function getLocales(): LocaleOption[] {
  return readdirSync(LOCALES_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const file = path.join(LOCALES_DIR, entry.name, "messages.json");
      const messages = JSON.parse(readFileSync(file, "utf8"));
      return { code: entry.name, name: messages.name, messages };
    })
    .sort((a, b) => a.code.localeCompare(b.code));
}

export function getDefaultLocale(): string {
  const file = path.join(LOCALES_DIR, "config.json");
  return JSON.parse(readFileSync(file, "utf8")).defaultLocale;
}
