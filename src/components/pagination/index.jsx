import React from "react";
import "./pagination.css";

const Pagination = ({ currentPage, totalPages = 10, onPageChange }) => {
  const generateNoOfPages = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
      // console.log("pages", pages);
    }
    return pages;
  };

  return (
    <div className="pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        className="pagination-btn"
        disabled={currentPage === 1}
      >
        prev
      </button>

      {generateNoOfPages().map((pageNo) => (
        <button
          className={`pagination-btn ${currentPage === pageNo ? "active" : ""}`}
          key={pageNo}
          onClick={() => onPageChange(pageNo)}
        >
          {pageNo}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        className="pagination-btn"
        disabled={currentPage === totalPages}
      >
        next
      </button>
    </div>
  );
};

export default Pagination;
