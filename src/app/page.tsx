import { MovieStore } from "@/features/movies/components/MovieStore";

import { loadUiLocales } from "@/lib/locales/loadLocales";

export default function Home() {
  return <MovieStore locales={loadUiLocales()} />;
}
