import { readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import type { LocaleData } from "@/types/localeData";

const LOCALES_DIR = path.join(process.cwd(), "src", "locales");

const text = z.string().trim().min(1);
const list = z.array(text).min(1);

const titleGroup = z
  .strictObject({
    templates: list,
    words: z.record(text, list),
  })
  .refine(({ templates, words }) =>
    templates.every((template) =>
      [...template.matchAll(/\{(\w+)\}/g)].every(([, key]) =>
        Object.hasOwn(words, key),
      ),
    ),
  );

const reviewGroup = z.strictObject({
  openings: list,
  details: list,
  verdicts: list,
});

export const localeDataSchema: z.ZodType<LocaleData> = z.strictObject({
  fakerLocale: text,
  genres: list,
  titleGroups: z.array(titleGroup).min(1),
  reviews: z.array(reviewGroup).min(1),
  trailer: z.strictObject({ taglines: list, starringLabels: list }),
});

export function getLocaleData(code: string): LocaleData {
  const file = path.join(LOCALES_DIR, code, "data.json");
  return localeDataSchema.parse(JSON.parse(readFileSync(file, "utf8")));
}
