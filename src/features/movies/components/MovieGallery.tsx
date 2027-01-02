import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import { Col, Row } from "react-bootstrap";
import type { GeneratedMovie } from "@/types/generation";
import { MovieCard } from "./MovieCard";

type MovieGalleryProps = {
  movies: GeneratedMovie[];
  isLoading: boolean;
  hasError: boolean;
  onEndReached: () => void;
};

export function MovieGallery({
  movies,
  isLoading,
  hasError,
  onEndReached,
}: MovieGalleryProps) {
  const t = useTranslations("ui");
  const end = useRef<HTMLDivElement>(null);
  const canLoadMore = !isLoading && !hasError && movies.length > 0;

  useEffect(() => {
    if (!canLoadMore || !end.current) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          onEndReached();
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(end.current);

    return () => observer.disconnect();
  }, [canLoadMore, movies.length, onEndReached]);

  if (movies.length === 0) {
    if (isLoading || hasError) {
      return null;
    }

    return (
      <p className="text-center text-body-secondary py-4">{t("empty")}</p>
    );
  }

  return (
    <>
      <Row xs={1} sm={2} lg={3} xxl={4} className="g-3 align-items-start">
        {movies.map((movie) => (
          <Col key={movie.index}>
            <MovieCard movie={movie} />
          </Col>
        ))}
      </Row>
      <div ref={end} />
    </>
  );
}
