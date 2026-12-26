import type { Locale, UiLocales, UiStrings } from "@/types/locales";
import type { Movie, MovieFilters } from "@/types/movies";
import type { Settings, ViewMode } from "@/types/settings";
import type { Trailer } from "@/types/trailer";

export type MovieStoreProps = {
  locales: UiLocales;
};

export type LocalesProviderProps = MovieStoreProps & {
  children: React.ReactNode;
};

export type ToolbarProps = {
  settings: Settings;
  onChange: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
};

export type RegionSelectProps = {
  label: string;
  value: Locale;
  onChange: (value: Locale) => void;
};

export type SeedInputProps = {
  label: string;
  randomLabel: string;
  value: string;
  onChange: (value: string) => void;
};

export type AverageInputProps = {
  locale: Locale;
  label: string;
  icon: React.ReactNode;
  value: number;
  onChange: (value: number) => void;
};

export type ViewSwitchProps = {
  text: Pick<UiStrings, "view" | "tableView" | "galleryView">;
  value: ViewMode;
  onChange: (value: ViewMode) => void;
};

export type FieldProps = {
  label: string;
  icon?: React.ReactNode;
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
};

export type MovieCatalogProps = {
  settings: Settings;
};

export type MovieViewProps = {
  filters: MovieFilters;
};

export type MovieItemProps = {
  movie: Movie;
  text: UiStrings;
};

export type TrailerPlayerProps = {
  trailer: Trailer;
  title: string;
  text: UiStrings;
};

export type TrailerStageProps = TrailerPlayerProps & {
  onClose: () => void;
};

export type MovieTableProps = {
  movies: Movie[];
  text: UiStrings;
};

export type PaginationProps = {
  page: number;
  text: UiStrings;
  onChange: (page: number) => void;
};

export type LoadStatusProps = {
  loading: boolean;
  failed: boolean;
  text: UiStrings;
  onRetry: () => void;
};
