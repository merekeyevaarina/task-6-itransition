import { pickParams } from "@/lib/validation/searchParams";
import { validate } from "@/lib/validation/validate";
import type { MovieQuery } from "@/types/movies";
import { movieQuerySchema } from "../schemas/movieQuerySchema";

export function parseMovieQuery(params: URLSearchParams): MovieQuery {
  const input = pickParams(params, Object.keys(movieQuerySchema.shape));
  return validate(movieQuerySchema, input);
}
