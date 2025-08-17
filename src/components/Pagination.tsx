import React from 'react';
import { usePagination, DOTS } from '../hooks/usePagination';
import PropTypes from 'prop-types';

interface PaginationProps {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
}

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul
      className="flex list-none justify-center items-center space-x-2"
      aria-label="Pagination Navigation"
    >
      <li>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={onPrevious}
          disabled={currentPage === 1}
          aria-label="Previous Page"
        >
          &lt;
        </button>
      </li>
      {paginationRange.map((pageNumber, idx) => {
        if (pageNumber === DOTS) {
          return <li key={idx} className="dots">...</li>;
        }

        return (
          <li key={idx}>
            <button
              className={`px-3 py-1 border rounded ${
                pageNumber === currentPage ? 'bg-blue-500 text-white' : ''
              }`}
              onClick={() => onPageChange(pageNumber)}
              aria-current={pageNumber === currentPage ? 'page' : undefined}
            >
              {pageNumber}
            </button>
          </li>
        );
      })}
      <li>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={onNext}
          disabled={currentPage === lastPage}
          aria-label="Next Page"
        >
          &gt;
        </button>
      </li>
    </ul>
  );
};

Pagination.propTypes = {
  onPageChange: PropTypes.func.isRequired,
  totalCount: PropTypes.number.isRequired,
  siblingCount: PropTypes.number,
  currentPage: PropTypes.number.isRequired,
  pageSize: PropTypes.number.isRequired
};

export default Pagination;
