import { useTranslations } from "next-intl";
import { Col, Row } from "react-bootstrap";
import type { Movie } from "@/types/movie";
import { MovieCard } from "./MovieCard";

type MovieGalleryProps = {
  movies: Movie[];
};

export function MovieGallery({ movies }: MovieGalleryProps) {
  const t = useTranslations("ui");
  if (movies.length === 0) {
    return (
      <p className="text-center text-body-secondary py-4">{t("empty")}</p>
    );
  }

  return (
    <Row xs={1} sm={2} lg={3} xxl={4} className="g-3 align-items-start">
      {movies.map((movie) => (
        <Col key={movie.index}>
          <MovieCard movie={movie} />
        </Col>
      ))}
    </Row>
  );
}
