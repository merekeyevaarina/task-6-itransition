import type { Faker } from "@faker-js/faker";
import type { PRNG } from "seedrandom";
import { ACTORS_MAX, ACTORS_MIN, YEAR_MAX, YEAR_MIN } from "@/lib/config";
import { seedFaker } from "@/lib/createFaker";
import { createPersonName } from "@/lib/createPersonName";
import type { LocaleData } from "@/types/localeData";
import type { Movie } from "@/types/movie";

type MainData = Pick<Movie, "title" | "actors" | "year" | "genre">;

function createTitle(faker: Faker, groups: LocaleData["titleGroups"]) {
  const { templates, words } = faker.helpers.arrayElement(groups);
  return faker.helpers
    .arrayElement(templates)
    .replace(/\{(\w+)\}/g, (_, key: string) =>
      faker.helpers.arrayElement(words[key]),
    );
}

export function generateMainData(faker: Faker, stream: PRNG): MainData {
  const { titleGroups, genres } = faker.rawDefinitions
    .store as unknown as LocaleData;
  seedFaker(faker, stream);

  return {
    title: createTitle(faker, titleGroups),
    actors: faker.helpers.uniqueArray(
      () => createPersonName(faker),
      faker.number.int({ min: ACTORS_MIN, max: ACTORS_MAX }),
    ),
    year: faker.number.int({ min: YEAR_MIN, max: YEAR_MAX }),
    genre: faker.helpers.arrayElement(genres),
  };
}
