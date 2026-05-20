import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const GenreDetailPage = () => {
  const { slug } = useParams();
  const [genre, setGenre] = useState(null);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [slug]);

  const fetchData = async () => {
    try {
      const genresRes = await axios.get(`${API_URL}/genres`, { params: { limit: 100 } });
      const foundGenre = genresRes.data.data.find(g => g.slug === slug);
      
      if (foundGenre) {
        setGenre(foundGenre);
        
        // Track genre view analytics
        axios.post(`${API_URL}/analytics/track-genre-view/${foundGenre.id}`).catch(err => {
          console.error('Analytics tracking error:', err);
        });
        
        const booksRes = await axios.get(`${API_URL}/books`, {
          params: { 
            genre_id: foundGenre.id,
            limit: 100
          }
        });
        setBooks(booksRes.data.data);
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#98FF98] text-xl">Loading...</div>
      </div>
    );
  }

  if (!genre) {
    return (
      <div className="min-h-screen bg-noise">
        <Navigation />
        <div className="pt-32 pb-24 px-4 text-center">
          <h1 className="font-heading text-4xl font-bold mb-4">Genre Not Found</h1>
          <p className="text-[#A1A1AA]">The genre you're looking for doesn't exist.</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-noise">
      <Navigation />
      
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8" data-testid={`genre-detail-${slug}`}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="font-heading text-5xl sm:text-6xl font-bold mb-4" data-testid="genre-name">
              {genre.name}
            </h1>
            <p className="text-xl text-[#A1A1AA]" data-testid="genre-description">
              {genre.description}
            </p>
            <div className="mt-4 text-sm text-[#A1A1AA] font-mono">
              {books.length} {books.length === 1 ? 'book' : 'books'} available
            </div>
          </div>
          
          {books.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {books.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-[#A1A1AA] text-lg">No books available in this genre yet.</p>
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default GenreDetailPage;