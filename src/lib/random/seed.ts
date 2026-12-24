import { MAX_SEED_LENGTH } from "@/config/settings";

export function sanitizeSeed(value: string): string {
  return value.replace(/\D/g, "").slice(0, MAX_SEED_LENGTH);
}

export function createRandomSeed(): string {
  const [high, low] = crypto.getRandomValues(new Uint32Array(2));
  return String((high & 0xffff) * 2 ** 32 + low);
}
