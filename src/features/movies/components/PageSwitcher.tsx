import { Button } from "react-bootstrap";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PaginationProps } from "@/types/components";
import styles from "./Movies.module.css";

export function PageSwitcher({ page, text, onChange }: PaginationProps) {
  return (
    <nav className={styles.pages}>
      <Button
        variant="secondary"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
      >
        <ChevronLeft size={16} />
        {text.previous}
      </Button>
      <span>
        {text.page} {page}
      </span>
      <Button variant="secondary" onClick={() => onChange(page + 1)}>
        {text.next}
        <ChevronRight size={16} />
      </Button>
    </nav>
  );
}
