"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button, Card, Collapse } from "react-bootstrap";
import { TrailerPlayer } from "@/features/trailer/TrailerPlayer";
import type { GeneratedMovie } from "@/types/generation";
import { MovieReviews } from "./MovieReviews";

type MovieProps = {
  movie: GeneratedMovie;
};

export function MovieCard({ movie }: MovieProps) {
  const t = useTranslations("ui");
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <Card.Body>
        <Card.Title as="h2" className="h5">
          {movie.index}. {movie.title}
        </Card.Title>
        <Card.Text className="mb-1">{movie.actors.join(", ")}</Card.Text>
        <Card.Text className="text-body-secondary">
          {movie.year} · {movie.genre}
        </Card.Text>
        <Button
          variant="link"
          className="p-0"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {t("details")}
        </Button>
        <Collapse in={open} mountOnEnter>
          <div>
            <div className="pt-2">
              <div className="mb-3">
                <TrailerPlayer trailer={movie.trailer} active={open} />
              </div>
              <MovieReviews movie={movie} />
            </div>
          </div>
        </Collapse>
      </Card.Body>
    </Card>
  );
}
