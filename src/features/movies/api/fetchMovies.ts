import type { GenerationError } from "@/types/generation";
import type { GeneratedMovie } from "@/types/generation";
import type { Settings } from "@/types/settings";

export class MoviesRequestError extends Error {
  constructor(readonly parameter?: string) {
    super("Movies request failed");
  }
}

export function moviesUrl(
  { locale, seed, likes, reviews }: Settings,
  page: number,
): string {
  const params = new URLSearchParams({
    locale,
    seed,
    page: String(page),
    likes: String(likes),
    reviews: String(reviews),
  });

  return `/api/movies?${params}`;
}

export async function fetchMovies(url: string): Promise<GeneratedMovie[]> {
  const response = await fetch(url);

  if (response.status === 400) {
    const { parameter }: GenerationError = await response.json();
    throw new MoviesRequestError(parameter);
  }

  if (!response.ok) {
    throw new MoviesRequestError();
  }

  const { movies }: { movies: GeneratedMovie[] } = await response.json();
  return movies;
}
