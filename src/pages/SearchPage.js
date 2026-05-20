import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';
import SearchBar from '@/components/SearchBar';
import Pagination from '@/components/Pagination';
import { Search as SearchIcon } from 'lucide-react';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    pages: 1,
    hasNext: false,
    hasPrev: false
  });

  useEffect(() => {
    if (query) {
      fetchResults();
    }
  }, [query, pagination.page]);

  const fetchResults = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/books`, {
        params: {
          search: query,
          page: pagination.page,
          limit: 12
        }
      });
      
      setBooks(response.data.data);
      setPagination({
        page: response.data.page,
        total: response.data.total,
        pages: response.data.pages,
        hasNext: response.data.has_next,
        hasPrev: response.data.has_prev
      });
    } catch (error) {
      console.error('Error fetching search results:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (newQuery) => {
    if (newQuery.trim()) {
      setSearchParams({ q: newQuery });
      setPagination(prev => ({ ...prev, page: 1 }));
    }
  };

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-noise">
      <Navigation />
      
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8" data-testid="search-page">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center mb-8">
            <SearchIcon size={48} className="text-[#98FF98]" />
          </div>
          
          <h1 className="font-heading text-5xl font-bold text-center mb-6">
            Search Results
          </h1>
          
          {/* Search Bar */}
          <div className="flex justify-center mb-12">
            <SearchBar 
              placeholder="Search for books or authors..." 
              onSearch={handleSearch}
              initialValue={query}
            />
          </div>
          
          {/* Results Summary */}
          {query && !loading && (
            <p className="text-center text-[#A1A1AA] mb-8" data-testid="search-results-count">
              Found {pagination.total} book{pagination.total !== 1 ? 's' : ''} matching "{query}"
            </p>
          )}
          
          {loading ? (
            <div className="text-center py-24">
              <div className="text-[#98FF98] text-xl">Searching...</div>
            </div>
          ) : (
            <>
              {books.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {books.map(book => (
                      <BookCard key={book.id} book={book} />
                    ))}
                  </div>
                  
                  <Pagination 
                    currentPage={pagination.page}
                    totalPages={pagination.pages}
                    onPageChange={handlePageChange}
                    hasNext={pagination.hasNext}
                    hasPrev={pagination.hasPrev}
                  />
                </>
              ) : (
                <div className="text-center py-24">
                  <p className="text-[#A1A1AA] text-lg mb-4">
                    No books found matching "{query}"
                  </p>
                  <p className="text-[#A1A1AA] text-sm">
                    Try searching with different keywords or browse our genres
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default SearchPage;
