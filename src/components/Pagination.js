import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ currentPage, totalPages, onPageChange, hasNext, hasPrev }) => {
  if (totalPages <= 1) return null;

  const pages = [];
  const maxVisible = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  
  if (endPage - startPage < maxVisible - 1) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center space-x-2 mt-12" data-testid="pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!hasPrev}
        className={`p-2 rounded-lg transition-colors ${
          hasPrev 
            ? 'hover:bg-[#1A1A1A] text-[#F5F5F0]' 
            : 'text-[#A1A1AA] cursor-not-allowed'
        }`}
        data-testid="prev-page-btn"
      >
        <ChevronLeft size={20} />
      </button>
      
      {startPage > 1 && (
        <>
          <button
            onClick={() => onPageChange(1)}
            className="px-4 py-2 rounded-lg hover:bg-[#1A1A1A] transition-colors"
          >
            1
          </button>
          {startPage > 2 && <span className="text-[#A1A1AA]">...</span>}
        </>
      )}
      
      {pages.map(page => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-4 py-2 rounded-lg transition-colors ${
            page === currentPage
              ? 'bg-[#98FF98] text-[#050505] font-semibold'
              : 'hover:bg-[#1A1A1A] text-[#F5F5F0]'
          }`}
          data-testid={`page-${page}-btn`}
        >
          {page}
        </button>
      ))}
      
      {endPage < totalPages && (
        <>
          {endPage < totalPages - 1 && <span className="text-[#A1A1AA]">...</span>}
          <button
            onClick={() => onPageChange(totalPages)}
            className="px-4 py-2 rounded-lg hover:bg-[#1A1A1A] transition-colors"
          >
            {totalPages}
          </button>
        </>
      )}
      
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasNext}
        className={`p-2 rounded-lg transition-colors ${
          hasNext 
            ? 'hover:bg-[#1A1A1A] text-[#F5F5F0]' 
            : 'text-[#A1A1AA] cursor-not-allowed'
        }`}
        data-testid="next-page-btn"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
