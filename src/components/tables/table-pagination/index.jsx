import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import { PageButton, PaginationNav, Summary, TableFooter } from "./styles";

function getVisiblePages(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push("start-ellipsis");
  for (let page = start; page <= end; page += 1) pages.push(page);
  if (end < totalPages - 1) pages.push("end-ellipsis");
  pages.push(totalPages);

  return pages;
}

function TablePagination({
  currentPage,
  totalPages,
  onPageChange,
  summary,
  ariaLabel,
  previousLabel,
  nextLabel,
  getPageLabel,
}) {
  return (
    <TableFooter>
      <Summary>{summary}</Summary>

      <PaginationNav aria-label={ariaLabel}>
        <PageButton
          type="button"
          aria-label={previousLabel}
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
        >
          <FiChevronRight />
        </PageButton>

        {getVisiblePages(currentPage, totalPages).map((page) =>
          typeof page === "number" ? (
            <PageButton
              key={page}
              type="button"
              $active={currentPage === page}
              aria-current={currentPage === page ? "page" : undefined}
              aria-label={getPageLabel(page)}
              onClick={() => onPageChange(page)}
            >
              {page}
            </PageButton>
          ) : (
            <span key={page} aria-hidden="true">
              …
            </span>
          ),
        )}

        <PageButton
          type="button"
          aria-label={nextLabel}
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
        >
          <FiChevronLeft />
        </PageButton>
      </PaginationNav>
    </TableFooter>
  );
}

export default TablePagination;
