import { z } from "zod";
import { getLocales } from "@/lib/locales";
import type {
  GenerationError,
  GenerationRequest,
} from "@/types/generation";

const AVERAGE_MAX = 10;

const average = z
  .string()
  .regex(/^\d+(\.\d+)?$/)
  .transform(Number)
  .pipe(z.number().max(AVERAGE_MAX));

const schema = z.object({
  locale: z
    .string()
    .refine((code) => getLocales().some((option) => option.code === code)),
  seed: z.string().regex(/^\d{0,20}$/),
  page: z
    .string()
    .regex(/^[1-9]\d{0,8}$/)
    .transform(Number),
  likes: average,
  reviews: average,
});

export function parseGenerationRequest(
  params: URLSearchParams,
): { request: GenerationRequest } | GenerationError {
  const result = schema.safeParse(
    Object.fromEntries(
      Object.keys(schema.shape).map((name) => [name, params.get(name) ?? ""]),
    ),
  );

  if (!result.success) {
    const parameter = String(result.error.issues[0].path[0]);
    return { error: "invalid_parameter", parameter };
  }

  return { request: result.data };
}
