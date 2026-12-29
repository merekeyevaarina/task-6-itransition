import type { Faker } from "@faker-js/faker";
import type { PRNG } from "seedrandom";
import { seedFaker } from "@/lib/createFaker";
import { createPersonName } from "@/lib/createPersonName";
import { sampleCount } from "@/lib/random/sampleCount";
import type { LocaleData } from "@/types/localeData";
import type { Review } from "@/types/movie";

function createReview(faker: Faker, groups: LocaleData["reviews"]): Review {
  const author = createPersonName(faker);
  const { openings, details, verdicts } = faker.helpers.arrayElement(groups);
  const text = [openings, details, verdicts]
    .map((sentences) => faker.helpers.arrayElement(sentences))
    .join(" ");

  return { author, text };
}

export function generateReviews(
  faker: Faker,
  average: number,
  stream: PRNG,
): Review[] {
  const { reviews } = faker.rawDefinitions.store as unknown as LocaleData;
  const count = sampleCount(average, stream);
  seedFaker(faker, stream);

  return Array.from({ length: count }, () => createReview(faker, reviews));
}
