import { Play } from "lucide-react";
import type { TrailerPosterProps } from "@/types/components";
import { posterBackground } from "../services/posterBackground";
import styles from "./Movies.module.css";

export function TrailerPoster({ movie, text }: TrailerPosterProps) {
  return (
    <div
      className={styles.poster}
      style={{ background: posterBackground(movie.trailerSeed) }}
    >
      <button
        type="button"
        className={styles.play}
        aria-label={text.play}
        title={text.trailerSoon}
        disabled
      >
        <Play size={22} />
      </button>
      <span className={styles.posterTitle}>{movie.title}</span>
    </div>
  );
}
