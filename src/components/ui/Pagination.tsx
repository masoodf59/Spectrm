import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  setPage: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  page,
  totalPages,
  setPage,
}) => {
  return (
    <div className="flex justify-center items-center gap-2 my-6">
      <button
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
        className={`pagination-btn ${page === 1 ? "pagination-disabled" : ""}`}
      >
        <ChevronLeft size={18} />
      </button>

      {Array.from({ length: totalPages }).map((_, index) => {
        const pageNumber = index + 1;
        const isActive = page === pageNumber;

        return (
          <button
            key={pageNumber}
            onClick={() => setPage(pageNumber)}
            className={`pagination-btn ${isActive ? "pagination-active" : ""}`}
          >
            {pageNumber}
          </button>
        );
      })}

      {/* Next */}
      <button
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
        className={`pagination-btn ${
          page === totalPages ? "pagination-disabled" : ""
        }`}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

export default Pagination;
