"use client";

import { useState } from "react";
import { Button } from "react-bootstrap";
import type { MovieItemProps } from "@/types/components";
import { MovieFeedback } from "./MovieFeedback";
import { TrailerPlayer } from "@/features/trailer/components/TrailerPlayer";
import styles from "./Movies.module.css";

export function MovieCard({ movie, text }: MovieItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <article className={styles.card}>
      <TrailerPlayer trailer={movie.trailer} title={movie.title} text={text} />
      <div className={styles.cardBody}>
        <span className={styles.muted}>
          #{movie.index} · {movie.year} · {movie.genre}
        </span>
        <h2 className={styles.heading}>{movie.title}</h2>
        <p className={styles.muted}>{movie.actors.join(", ")}</p>
        <Button
          variant="secondary"
          size="sm"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? text.hideDetails : text.details}
        </Button>
        {open && <MovieFeedback movie={movie} text={text} />}
      </div>
    </article>
  );
}
