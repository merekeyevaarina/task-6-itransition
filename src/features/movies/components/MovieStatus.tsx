import { useTranslations } from "next-intl";
import { Alert, Button, Spinner } from "react-bootstrap";
import { MoviesRequestError } from "../api/fetchMovies";

type MovieStatusProps = {
  error: Error | undefined;
  isLoading: boolean;
  onRetry: () => void;
};

export function MovieStatus({ error, isLoading, onRetry }: MovieStatusProps) {
  const t = useTranslations("ui");
  const errors = useTranslations("errors");

  if (isLoading) {
    return (
      <div className="text-center py-3">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">{t("loading")}</span>
        </Spinner>
      </div>
    );
  }

  if (!error) {
    return null;
  }

  const parameter =
    error instanceof MoviesRequestError ? error.parameter : undefined;

  return (
    <Alert
      variant="danger"
      className="d-flex align-items-center justify-content-between gap-3"
    >
      <span>
        {parameter
          ? errors("invalid_parameter", { parameter })
          : t("loadError")}
      </span>
      <Button variant="outline-danger" onClick={onRetry}>
        {t("retry")}
      </Button>
    </Alert>
  );
}
