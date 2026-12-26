import seedrandom from "seedrandom";
import type { Faker } from "@faker-js/faker";
import type { Random } from "@/types/generator";

export function createRandom(...key: (string | number)[]): Random {
  return seedrandom(JSON.stringify(key));
}

export function randomInteger(random: Random, min: number, max: number): number {
  return min + Math.floor(random() * (max - min + 1));
}

export function randomBetween(random: Random, min: number, max: number): number {
  return Math.round((min + random() * (max - min)) * 100) / 100;
}

export function pick<T>(random: Random, items: readonly T[]): T {
  return items[Math.floor(random() * items.length)];
}

export function shuffle<T>(random: Random, items: readonly T[]): T[] {
  const result = [...items];
  for (let last = result.length - 1; last > 0; last--) {
    const other = randomInteger(random, 0, last);
    [result[last], result[other]] = [result[other], result[last]];
  }
  return result;
}

export function randomCount(random: Random, average: number): number {
  const whole = Math.floor(average);
  return whole + (random() < average - whole ? 1 : 0);
}

export function seedFaker(faker: Faker, random: Random): Faker {
  faker.seed([random.int32(), random.int32()]);
  return faker;
}
