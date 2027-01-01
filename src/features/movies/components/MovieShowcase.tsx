"use client";

import { NextIntlClientProvider } from "next-intl";
import { useState } from "react";
import { Container } from "react-bootstrap";
import { Toolbar } from "@/features/settings/components/Toolbar";
import { useSettings } from "@/features/settings/hooks/useSettings";
import type { LocaleOption } from "@/types/locale";
import type { ViewMode } from "@/types/view";
import { useMovieFeed } from "../hooks/useMovieFeed";
import { useMovies } from "../hooks/useMovies";
import { MovieGallery } from "./MovieGallery";
import { MovieStatus } from "./MovieStatus";
import { MovieTable } from "./MovieTable";
import { TablePagination } from "./TablePagination";

type MovieShowcaseProps = {
  locales: LocaleOption[];
  defaultLocale: string;
};

export function MovieShowcase({ locales, defaultLocale }: MovieShowcaseProps) {
  const { settings, changeSettings, page, setPage } =
    useSettings(defaultLocale);
  const [view, setView] = useState<ViewMode>("table");

  const { messages } =
    locales.find((locale) => locale.code === settings.locale) ?? locales[0];

  const table = useMovies(settings, page, view === "table");
  const gallery = useMovieFeed(settings, view === "gallery");

  const resultKey = [...Object.values(settings), page].join("|");

  return (
    <NextIntlClientProvider
      locale={settings.locale}
      messages={messages}
      timeZone="UTC"
    >
      <div lang={settings.locale}>
        <Toolbar
          locales={locales}
          settings={settings}
          view={view}
          onChange={changeSettings}
          onViewChange={setView}
        />
        <Container fluid as="main" className="py-3">
          {view === "table" ? (
            <>
              <MovieStatus
                error={table.error}
                isLoading={table.isLoading}
                onRetry={table.retry}
              />
              <MovieTable
                key={resultKey}
                movies={table.movies}
                isLoading={table.isLoading || Boolean(table.error)}
              />
              <TablePagination page={page} onPageChange={setPage} />
            </>
          ) : (
            <>
              <MovieGallery
                key={resultKey}
                movies={gallery.movies}
                isLoading={gallery.isLoading}
                hasError={Boolean(gallery.error)}
                onEndReached={gallery.loadMore}
              />
              <MovieStatus
                error={gallery.error}
                isLoading={gallery.isLoading}
                onRetry={gallery.retry}
              />
            </>
          )}
        </Container>
      </div>
    </NextIntlClientProvider>
  );
}
