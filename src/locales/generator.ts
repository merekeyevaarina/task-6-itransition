import { fakerDE, fakerEN_US } from "@faker-js/faker";
import type { LocaleData } from "@/types/generator";
import type { Locale } from "@/types/locales";
import deDE from "./de-DE/movies.json";
import enUS from "./en-US/movies.json";

export const localeData: Record<Locale, LocaleData> = {
  "en-US": { faker: fakerEN_US, dictionary: enUS },
  "de-DE": { faker: fakerDE, dictionary: deDE },
};
