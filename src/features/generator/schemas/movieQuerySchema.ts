import { z } from "zod";
import { AVERAGE_LIMITS, DEFAULT_SETTINGS, MAX_SEED_LENGTH } from "@/config/settings";
import { getLocaleCodes } from "@/lib/locales/loadLocales";

const { min, max } = AVERAGE_LIMITS;
const localeCodes = getLocaleCodes();
const seedMessage = `seed must be 1 to ${MAX_SEED_LENGTH} digits`;
const pageMessage = "page must be a positive integer";

function average(name: string, fallback: number) {
  const message = `${name} must be a number from ${min} to ${max}`;
  return z
    .string()
    .regex(/^\d+(\.\d+)?$/, { error: message, abort: true })
    .transform(Number)
    .pipe(z.number().min(min, message).max(max, message))
    .default(fallback);
}

export const movieQuerySchema = z.object({
  locale: z
    .enum(localeCodes, `locale must be one of: ${localeCodes.join(", ")}`)
    .default(DEFAULT_SETTINGS.locale),
  seed: z
    .string()
    .regex(/^\d+$/, { error: seedMessage, abort: true })
    .max(MAX_SEED_LENGTH, seedMessage)
    .default(DEFAULT_SETTINGS.seed),
  page: z
    .string()
    .regex(/^[1-9]\d{0,11}$/, pageMessage)
    .transform(Number)
    .default(1),
  likes: average("likes", DEFAULT_SETTINGS.likes),
  reviews: average("reviews", DEFAULT_SETTINGS.reviews),
});
