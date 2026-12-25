import { pick, seedFaker } from "@/lib/random/stream";
import type { MovieContext } from "@/types/generator";
import { fillTemplate } from "./template";

export function generateTitle({ faker, dictionary, createStream }: MovieContext): string {
  const random = createStream("title");
  const seeded = seedFaker(faker, random);
  const group = pick(random, dictionary.titles);

  return fillTemplate(
    pick(random, group.patterns),
    random,
    {
      city: () => seeded.location.city(),
      name: () => seeded.person.lastName(),
    },
    group.words,
  );
}
