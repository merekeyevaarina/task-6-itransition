import type { MovieBatch, MovieQuery } from "@/types/movies";

export async function fetchMovies(
  query: MovieQuery,
  signal: AbortSignal,
): Promise<MovieBatch> {
  const params = new URLSearchParams(
    Object.entries(query).map(([name, value]) => [name, String(value)]),
  );
  const response = await fetch(`/api/movies?${params}`, { signal });
  if (!response.ok) throw new Error(`Request failed with ${response.status}`);
  return response.json();
}
