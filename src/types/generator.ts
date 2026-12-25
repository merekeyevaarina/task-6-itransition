import type { Faker } from "@faker-js/faker";
import type { PRNG } from "seedrandom";

export type Random = PRNG;

export type TitleGroup = {
  patterns: string[];
  words: Partial<Record<string, string[]>>;
};

export type MovieDictionary = {
  genres: string[];
  titles: TitleGroup[];
  reviews: string[][];
};

export type LocaleData = {
  faker: Faker;
  dictionary: MovieDictionary;
};

export type Placeholders = Partial<Record<string, () => string>>;

export type MovieContext = LocaleData & {
  createStream: (name: string) => Random;
};
