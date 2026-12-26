import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { allLocales, Faker } from "@faker-js/faker";
import type { z } from "zod";
import { DEFAULT_SETTINGS } from "@/config/settings";
import type { LocaleData } from "@/types/generator";
import type { Locale, UiLocales } from "@/types/locales";
import { movieDictionarySchema } from "./schemas/movieDictionarySchema";
import { uiSchema } from "./schemas/uiSchema";

const DIRECTORY = path.join(process.cwd(), "src", "locales");
const cache = new Map<Locale, LocaleData>();

function readLocaleFile<T>(schema: z.ZodType<T>, locale: Locale, file: string): T {
  const content = readFileSync(path.join(DIRECTORY, locale, file), "utf-8");
  return schema.parse(JSON.parse(content));
}

export function getLocaleCodes(): Locale[] {
  const codes = readdirSync(DIRECTORY, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const isDefault = (code: Locale) => Number(code === DEFAULT_SETTINGS.locale);
  return codes.sort((first, second) => isDefault(second) - isDefault(first));
}

export function loadUiLocales(): UiLocales {
  return Object.fromEntries(
    getLocaleCodes().map((code) => [code, readLocaleFile(uiSchema, code, "ui.json")]),
  );
}

export function getLocaleData(locale: Locale): LocaleData {
  const cached = cache.get(locale);
  if (cached) return cached;

  const dictionary = readLocaleFile(movieDictionarySchema, locale, "movies.json");
  const definition = allLocales[dictionary.fakerLocale as keyof typeof allLocales];
  if (!definition) throw new Error(`Unknown Faker locale ${dictionary.fakerLocale}`);
  const faker = new Faker({ locale: [definition, allLocales.en, allLocales.base] });

  const data = { faker, dictionary };
  cache.set(locale, data);
  return data;
}
