import PropTypes from "prop-types";
import { Button } from "../../ui/button";

const Pagination = ({ pageIndex, totalRecords, pageSize, onPageChange }) => {
  const totalPages = Math.ceil(totalRecords / pageSize);

  // Ensure the total pages is at least 1
  const safeTotalPages = totalPages > 0 ? totalPages : 1;

  const handlePrevious = () => {
    if (pageIndex > 0) {
      onPageChange(pageIndex - 1);
    }
  };

  const handleNext = () => {
    if (pageIndex < safeTotalPages - 1) {
      onPageChange(pageIndex + 1);
    }
  };

  const getPaginationItems = () => {
    const maxVisiblePages = 5;
    const startPage = Math.max(pageIndex - Math.floor(maxVisiblePages / 2), 0);
    const endPage = Math.min(startPage + maxVisiblePages, safeTotalPages);

    const items = [];
    for (let i = startPage; i < endPage; i++) {
      items.push(
        <PaginationItem key={i} active={pageIndex === i}>
          <PaginationLink onClick={() => onPageChange(i)}>{i + 1}</PaginationLink>
        </PaginationItem>
      );
    }
    return items;
  };

  if (totalRecords === 0) {
    return null; // Hide pagination if no data
  }

  return (
    <div className="pagination-wrapper flex items-center justify-center space-x-2 mt-4">
      <PaginationPrevious onClick={handlePrevious} disabled={pageIndex === 0}>
        Previous
      </PaginationPrevious>
      <div className="flex space-x-1">
        {getPaginationItems()}
      </div>
      <PaginationNext onClick={handleNext} disabled={pageIndex >= safeTotalPages - 1}>
        Next
      </PaginationNext>
    </div>
  );
};

// Helper Components
const PaginationItem = ({ children, active }) => (
  <div
    className={`flex items-center justify-center rounded-md px-4 py-2 cursor-pointer transition-all duration-200 ${
      active
        ? "bg-[#0E4653] text-white"
        : "bg-gray-200 text-gray-900 hover:bg-gray-300"
    }`}
  >
    {children}
  </div>
);

const PaginationLink = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="text-sm font-medium transition-all duration-200 focus:outline-none"
  >
    {children}
  </button>
);

const PaginationPrevious = ({ children, onClick, disabled }) => (
  <Button
    variant="outline"
    size="sm"
    onClick={onClick}
    disabled={disabled}
    className="px-4 py-2 text-sm"
  >
    {children}
  </Button>
);

const PaginationNext = ({ children, onClick, disabled }) => (
  <Button
    variant="outline"
    size="sm"
    onClick={onClick}
    disabled={disabled}
    className="px-4 py-2 text-sm"
  >
    {children}
  </Button>
);

// PropTypes for validation
Pagination.propTypes = {
  pageIndex: PropTypes.number.isRequired,
  totalRecords: PropTypes.number.isRequired,
  pageSize: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

PaginationItem.propTypes = {
  children: PropTypes.node.isRequired,
  active: PropTypes.bool,
};

PaginationLink.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired,
};

PaginationPrevious.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
};

PaginationNext.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
};

export default Pagination;
