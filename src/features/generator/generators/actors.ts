import { ACTOR_COUNT } from "@/config/generator";
import { randomInteger, seedFaker } from "@/lib/random/stream";
import type { MovieContext } from "@/types/generator";

export function generateActors({ faker, createStream }: MovieContext): string[] {
  const random = createStream("actors");
  const count = randomInteger(random, ACTOR_COUNT.min, ACTOR_COUNT.max);
  const seeded = seedFaker(faker, random);

  return seeded.helpers.uniqueArray(
    () => `${seeded.person.firstName()} ${seeded.person.lastName()}`,
    count,
  );
}
