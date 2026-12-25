import { Heart } from "lucide-react";
import type { MovieItemProps } from "@/types/components";
import styles from "./Movies.module.css";

export function MovieFeedback({ movie, text }: MovieItemProps) {
  return (
    <div className={styles.feedback}>
      <div className={styles.likes}>
        <Heart size={16} />
        {text.likes}: {movie.likes}
      </div>
      <h3 className={styles.heading}>
        {text.reviews}: {movie.reviews.length}
      </h3>
      {movie.reviews.length === 0 && (
        <p className={styles.muted}>{text.noReviews}</p>
      )}
      <ul className={styles.reviews}>
        {movie.reviews.map((review, position) => (
          <li key={position}>
            <p>{review.text}</p>
            <span className={styles.muted}>{review.author}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
