import { MovieShowcase } from "@/features/movies/components/MovieShowcase";
import { getDefaultLocale, getLocales } from "@/lib/locales";

export default function Home() {
  return (
    <MovieShowcase locales={getLocales()} defaultLocale={getDefaultLocale()} />
  );
}
