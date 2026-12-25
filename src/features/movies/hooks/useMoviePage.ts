"use client";

import { useEffect, useState } from "react";
import type { MovieFilters, PageResult } from "@/types/movies";
import { fetchMovies } from "../services/fetchMovies";

export function useMoviePage(filters: MovieFilters, page: number) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState<PageResult>();
  const key = `${page}:${attempt}`;

  useEffect(() => {
    const controller = new AbortController();

    fetchMovies({ ...filters, page }, controller.signal)
      .then(({ movies }) => setResult({ key, movies, failed: false }))
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({ key, movies: [], failed: true });
        }
      });

    return () => controller.abort();
  }, [filters, page, key]);

  const current = result?.key === key ? result : undefined;

  return {
    movies: current?.movies ?? [],
    loading: !current,
    failed: current?.failed ?? false,
    retry: () => setAttempt((value) => value + 1),
  };
}
