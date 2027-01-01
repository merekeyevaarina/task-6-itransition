import { useCallback, useEffect } from "react";
import useSWRInfinite from "swr/infinite";
import type { Settings } from "@/types/settings";
import { fetchMovies, moviesUrl } from "../api/fetchMovies";

export function useMovieFeed(settings: Settings, enabled: boolean) {
  const firstUrl = enabled ? moviesUrl(settings, 1) : null;
  const { data, error, size, setSize, isValidating, mutate } = useSWRInfinite(
    (position) => (enabled ? moviesUrl(settings, position + 1) : null),
    fetchMovies,
    {
      revalidateFirstPage: false,
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
    },
  );

  useEffect(() => {
    setSize(1);
  }, [firstUrl, setSize]);

  const loadMore = useCallback(() => {
    setSize((current) => current + 1);
  }, [setSize]);

  return {
    movies: data?.flat() ?? [],
    error,
    isLoading: isValidating || (!error && data?.[size - 1] === undefined),
    loadMore,
    retry: () => mutate(),
  };
}
