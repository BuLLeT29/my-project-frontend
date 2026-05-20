import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import SearchBar from '@/components/SearchBar';
import Pagination from '@/components/Pagination';
import { Link } from 'react-router-dom';
import { Library, ArrowRight } from 'lucide-react';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const GenresPage = () => {
  const [genres, setGenres] = useState([]);
  const [genreBooks, setGenreBooks] = useState({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    pages: 1,
    hasNext: false,
    hasPrev: false
  });

  useEffect(() => {
    fetchData();
  }, [pagination.page, searchTerm]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const genresRes = await axios.get(`${API_URL}/genres`, {
        params: {
          page: pagination.page,
          limit: 10,
          search: searchTerm || undefined
        }
      });
      
      setGenres(genresRes.data.data);
      setPagination({
        page: genresRes.data.page,
        total: genresRes.data.total,
        pages: genresRes.data.pages,
        hasNext: genresRes.data.has_next,
        hasPrev: genresRes.data.has_prev
      });
      
      // Fetch books for each genre
      const booksRes = await axios.get(`${API_URL}/books`, {
        params: { limit: 100 }
      });
      
      const grouped = {};
      booksRes.data.data.forEach(book => {
        if (!grouped[book.genre_id]) {
          grouped[book.genre_id] = [];
        }
        grouped[book.genre_id].push(book);
      });
      setGenreBooks(grouped);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const handlePageChange = (page) => {
    setPagination(prev => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading && genres.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#98FF98] text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-noise">
      <Navigation />
      
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8" data-testid="genres-page">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center mb-8">
            <Library size={48} className="text-[#98FF98]" />
          </div>
          
          <h1 className="font-heading text-5xl sm:text-6xl font-bold text-center mb-6" data-testid="genres-title">
            Explore Our Collection
          </h1>
          <p className="text-xl text-[#A1A1AA] text-center mb-12 max-w-2xl mx-auto">
            Discover curated books across diverse genres, each carrying stories that matter.
          </p>
          
          {/* Search Bar */}
          <div className="flex justify-center mb-12">
            <SearchBar 
              placeholder="Search genres..." 
              onSearch={handleSearch}
              initialValue={searchTerm}
            />
          </div>
          
          {/* Results Summary */}
          {searchTerm && (
            <p className="text-center text-[#A1A1AA] mb-8">
              Found {pagination.total} genre{pagination.total !== 1 ? 's' : ''} matching "{searchTerm}"
            </p>
          )}
          
          {loading ? (
            <div className="text-center py-12">
              <div className="text-[#98FF98]">Loading...</div>
            </div>
          ) : (
            <>
              <div className="space-y-16">
                {genres.map(genre => (
                  <div key={genre.id} className="fade-in" data-testid={`genre-section-${genre.slug}`}>
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h2 className="font-heading text-4xl font-bold mb-2">{genre.name}</h2>
                        <p className="text-[#A1A1AA]">{genre.description}</p>
                      </div>
                      <Link 
                        to={`/genres/${genre.slug}`} 
                        className="text-[#98FF98] hover:text-[#7FE67F] transition-colors inline-flex items-center space-x-2"
                        data-testid={`view-all-${genre.slug}`}
                      >
                        <span>View All</span>
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {(genreBooks[genre.id] || []).slice(0, 4).map(book => (
                        <Link 
                          key={book.id} 
                          to={`/books/${book.id}`} 
                          className="group"
                          data-testid={`book-preview-${book.id}`}
                        >
                          <div className="relative overflow-hidden rounded-lg mb-3">
                            <img 
                              src={book.cover_image} 
                              alt={book.title} 
                              className="w-full h-72 object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <h3 className="font-heading text-lg font-semibold text-[#F5F5F0] group-hover:text-[#98FF98] transition-colors">
                            {book.title}
                          </h3>
                          <p className="text-sm text-[#A1A1AA]">{book.author}</p>
                        </Link>
                      ))}
                    </div>
                    
                    {(!genreBooks[genre.id] || genreBooks[genre.id].length === 0) && (
                      <p className="text-[#A1A1AA] text-center py-12">No books available in this genre yet.</p>
                    )}
                  </div>
                ))}
              </div>
              
              {genres.length === 0 && (
                <div className="text-center py-24">
                  <p className="text-[#A1A1AA] text-lg">No genres found matching your search.</p>
                </div>
              )}
              
              <Pagination 
                currentPage={pagination.page}
                totalPages={pagination.pages}
                onPageChange={handlePageChange}
                hasNext={pagination.hasNext}
                hasPrev={pagination.hasPrev}
              />
            </>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default GenresPage;
