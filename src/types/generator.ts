import type { Faker } from "@faker-js/faker";
import type { PRNG } from "seedrandom";
import type { z } from "zod";
import type { movieDictionarySchema } from "@/lib/locales/schemas/movieDictionarySchema";

export type Random = PRNG;

export type TitleGroup = {
  patterns: string[];
  words: Partial<Record<string, string[]>>;
};

export type MovieDictionary = z.infer<typeof movieDictionarySchema>;

export type Genre = MovieDictionary["genres"][number];

export type LocaleData = {
  faker: Faker;
  dictionary: MovieDictionary;
};

export type Placeholders = Partial<Record<string, () => string>>;

export type MovieContext = LocaleData & {
  createStream: (name: string) => Random;
};
