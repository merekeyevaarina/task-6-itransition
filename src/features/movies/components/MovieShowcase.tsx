"use client";

import { NextIntlClientProvider } from "next-intl";
import { useState } from "react";
import { Container } from "react-bootstrap";
import { Toolbar } from "@/features/settings/components/Toolbar";
import { useSettings } from "@/features/settings/hooks/useSettings";
import type { LocaleOption } from "@/types/locale";
import type { Movie } from "@/types/movie";
import type { ViewMode } from "@/types/view";
import { MovieGallery } from "./MovieGallery";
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

  const movies: Movie[] = [];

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
              <MovieTable key={resultKey} movies={movies} />
              <TablePagination
                page={page}
                onPageChange={setPage}
              />
            </>
          ) : (
            <MovieGallery key={resultKey} movies={movies} />
          )}
        </Container>
      </div>
    </NextIntlClientProvider>
  );
}
