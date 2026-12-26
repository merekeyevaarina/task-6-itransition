"use client";

import { useState } from "react";
import { scrollToTop } from "@/lib/utils/scrollToTop";
import { useUiStrings } from "@/features/settings/context/LocalesProvider";
import type { MovieViewProps } from "@/types/components";
import { useMoviePage } from "../hooks/useMoviePage";
import { LoadStatus } from "./LoadStatus";
import { MovieTable } from "./MovieTable";
import { PageSwitcher } from "./PageSwitcher";

export function TableView({ filters }: MovieViewProps) {
  const [page, setPage] = useState(1);
  const { movies, loading, failed, retry } = useMoviePage(filters, page);
  const text = useUiStrings(filters.locale);

  function changePage(next: number) {
    setPage(next);
    scrollToTop();
  }

  return (
    <>
      {movies.length > 0 && <MovieTable movies={movies} text={text} />}
      <LoadStatus loading={loading} failed={failed} text={text} onRetry={retry} />
      <PageSwitcher page={page} text={text} onChange={changePage} />
    </>
  );
}
