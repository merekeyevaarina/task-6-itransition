"use client";

import { useCallback, useEffect, useState } from "react";
import type { Movie, MovieFilters } from "@/types/movies";
import { fetchMovies } from "../services/fetchMovies";

export function useInfiniteMovies(filters: MovieFilters) {
  const [batches, setBatches] = useState<Movie[][]>([]);
  const [requested, setRequested] = useState(1);
  const [failed, setFailed] = useState(false);
  const loaded = batches.length;
  const loading = loaded < requested && !failed;

  useEffect(() => {
    if (!loading) return;
    const controller = new AbortController();

    fetchMovies({ ...filters, page: loaded + 1 }, controller.signal)
      .then(({ movies }) => setBatches((current) => [...current, movies]))
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });

    return () => controller.abort();
  }, [filters, loaded, loading]);

  const loadMore = useCallback(() => setRequested(loaded + 1), [loaded]);
  const retry = useCallback(() => setFailed(false), []);

  return { movies: batches.flat(), loading, failed, loadMore, retry };
}
