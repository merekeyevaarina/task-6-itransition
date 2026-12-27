import { ThumbsUp } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Movie } from "@/types/movie";

type MovieReviewsProps = {
  movie: Movie;
};

export function MovieReviews({ movie }: MovieReviewsProps) {
  const t = useTranslations("ui");
  return (
    <div>
      <p className="d-flex align-items-center gap-2 mb-2">
        <ThumbsUp size={16} aria-label={t("likes")} />
        {movie.likes}
      </p>
      {movie.reviews.length === 0 ? (
        <p className="text-body-secondary mb-0">{t("noReviews")}</p>
      ) : (
        <ul className="list-unstyled mb-0">
          {movie.reviews.map((review, position) => (
            <li key={position} className="mb-2">
              <strong>{review.author}</strong>
              <div>{review.text}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
