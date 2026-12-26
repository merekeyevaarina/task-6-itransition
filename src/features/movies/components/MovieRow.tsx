"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import type { MovieItemProps } from "@/types/components";
import { MovieFeedback } from "./MovieFeedback";
import { TrailerPlayer } from "@/features/trailer/components/TrailerPlayer";
import styles from "./Movies.module.css";

export function MovieRow({ movie, text }: MovieItemProps) {
  const [open, setOpen] = useState(false);
  const Chevron = open ? ChevronDown : ChevronRight;

  return (
    <>
      <tr className={styles.row} onClick={() => setOpen((value) => !value)}>
        <td>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-label={`${open ? text.hideDetails : text.details}: ${movie.title}`}
          >
            <Chevron size={16} />
            {movie.index}
          </button>
        </td>
        <td className={styles.strong}>{movie.title}</td>
        <td>{movie.actors.join(", ")}</td>
        <td>{movie.year}</td>
        <td>{movie.genre}</td>
      </tr>
      {open && (
        <tr>
          <td colSpan={5}>
            <div className={styles.details}>
              <TrailerPlayer trailer={movie.trailer} title={movie.title} text={text} />
              <MovieFeedback movie={movie} text={text} />
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
