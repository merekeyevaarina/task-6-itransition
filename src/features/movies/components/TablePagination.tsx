import { useTranslations } from "next-intl";
import { Pagination } from "react-bootstrap";

type TablePaginationProps = {
  page: number;
  onPageChange: (page: number) => void;
};

export function TablePagination({
  page,
  onPageChange,
}: TablePaginationProps) {
  const t = useTranslations("ui");
  return (
    <Pagination className="justify-content-center">
      <Pagination.Item
        disabled={page === 1}
        aria-label={t("previousPage")}
        onClick={() => onPageChange(page - 1)}
      >
        ‹
      </Pagination.Item>
      <Pagination.Item active activeLabel="">
        {page}
      </Pagination.Item>
      <Pagination.Item
        aria-label={t("nextPage")}
        onClick={() => onPageChange(page + 1)}
      >
        ›
      </Pagination.Item>
    </Pagination>
  );
}
