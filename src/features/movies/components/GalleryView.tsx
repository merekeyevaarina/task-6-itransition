"use client";

import { useUiStrings } from "@/features/settings/context/LocalesProvider";
import type { MovieViewProps } from "@/types/components";
import { useInfiniteMovies } from "../hooks/useInfiniteMovies";
import { useScrollEnd } from "../hooks/useScrollEnd";
import { LoadStatus } from "./LoadStatus";
import { MovieCard } from "./MovieCard";
import styles from "./Movies.module.css";

export function GalleryView({ filters }: MovieViewProps) {
  const { movies, loading, failed, loadMore, retry } = useInfiniteMovies(filters);
  const end = useScrollEnd(!loading && !failed, loadMore);
  const text = useUiStrings(filters.locale);

  return (
    <>
      <div className={styles.gallery}>
        {movies.map((movie) => (
          <MovieCard key={movie.index} movie={movie} text={text} />
        ))}
      </div>
      <LoadStatus loading={loading} failed={failed} text={text} onRetry={retry} />
      <div ref={end} />
    </>
  );
}
