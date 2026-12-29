import { allLocales, Faker, type LocaleDefinition } from "@faker-js/faker";
import type { PRNG } from "seedrandom";
import type { LocaleData } from "@/types/localeData";

const LOCALES: Partial<Record<string, LocaleDefinition>> = allLocales;

export function createFaker({ fakerLocale, ...store }: LocaleData): Faker {
  const main = LOCALES[fakerLocale];

  if (!main) {
    throw new Error(`Unknown Faker locale: ${fakerLocale}`);
  }

  const parent = LOCALES[fakerLocale.split("_")[0]];
  const chain = new Set(
    [{ store }, main, parent, allLocales.base].filter(
      (definition) => definition !== undefined,
    ),
  );

  return new Faker({ locale: [...chain] });
}

export function seedFaker(faker: Faker, stream: PRNG): void {
  faker.seed(stream.int32() >>> 0);
}
