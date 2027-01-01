import useSWRImmutable from "swr/immutable";
import type { Settings } from "@/types/settings";
import { fetchMovies, moviesUrl } from "../api/fetchMovies";

export function useMovies(settings: Settings, page: number, enabled: boolean) {
  const { data, error, isValidating, mutate } = useSWRImmutable(
    enabled ? moviesUrl(settings, page) : null,
    fetchMovies,
    { keepPreviousData: true, shouldRetryOnError: false },
  );

  return {
    movies: data ?? [],
    error,
    isLoading: isValidating || (!data && !error),
    retry: () => mutate(),
  };
}
