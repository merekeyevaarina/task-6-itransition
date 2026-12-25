import { Alert, Button, Spinner } from "react-bootstrap";
import type { LoadStatusProps } from "@/types/components";
import styles from "./Movies.module.css";

export function LoadStatus({ loading, failed, text, onRetry }: LoadStatusProps) {
  if (failed) {
    return (
      <Alert variant="danger" className={styles.status}>
        {text.loadError}
        <Button variant="primary" size="sm" onClick={onRetry}>
          {text.retry}
        </Button>
      </Alert>
    );
  }

  if (!loading) return null;

  return (
    <div className={styles.status}>
      <Spinner animation="border" variant="primary" role="status">
        <span className="visually-hidden">{text.loading}</span>
      </Spinner>
    </div>
  );
}
