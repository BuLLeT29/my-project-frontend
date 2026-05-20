import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Calendar, Hash, DollarSign, ExternalLink, ArrowLeft } from 'lucide-react';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const BookDetailPage = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [genre, setGenre] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const bookRes = await axios.get(`${API_URL}/books/${id}`);
      setBook(bookRes.data);
      
      const genreRes = await axios.get(`${API_URL}/genres/${bookRes.data.genre_id}`);
      setGenre(genreRes.data);
    } catch (error) {
      console.error('Error fetching book:', error);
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

  if (!book) {
    return (
      <div className="min-h-screen bg-noise">
        <Navigation />
        <div className="pt-32 pb-24 px-4 text-center">
          <h1 className="font-heading text-4xl font-bold mb-4">Book Not Found</h1>
          <p className="text-[#A1A1AA]">The book you're looking for doesn't exist.</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-noise">
      <Navigation />
      
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8" data-testid={`book-detail-${id}`}>
        <div className="max-w-6xl mx-auto">
          <Link 
            to="/genres" 
            className="inline-flex items-center space-x-2 text-[#98FF98] hover:text-[#7FE67F] mb-8 transition-colors"
            data-testid="back-to-genres"
          >
            <ArrowLeft size={18} />
            <span>Back to Genres</span>
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <img 
                src={book.cover_image} 
                alt={book.title} 
                className="w-full rounded-lg shadow-2xl"
                data-testid="book-cover"
              />
            </div>
            
            <div>
              {genre && (
                <Link 
                  to={`/genres/${genre.slug}`} 
                  className="inline-block px-4 py-1 rounded-full text-sm border border-[#98FF98] text-[#98FF98] hover:bg-[#98FF98] hover:text-[#050505] transition-all mb-4"
                  data-testid="book-genre-link"
                >
                  {genre.name}
                </Link>
              )}
              
              <h1 className="font-heading text-5xl font-bold mb-4" data-testid="book-title">
                {book.title}
              </h1>
              
              <p className="text-2xl text-[#A1A1AA] mb-8" data-testid="book-author">
                by {book.author}
              </p>
              
              <p className="text-lg leading-relaxed mb-8 text-[#F5F5F0]" data-testid="book-description">
                {book.description}
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3 text-[#A1A1AA]">
                  <Calendar size={20} className="text-[#98FF98]" />
                  <span className="font-mono" data-testid="book-publication-date">Published: {book.publication_date}</span>
                </div>
                
                <div className="flex items-center space-x-3 text-[#A1A1AA]">
                  <Hash size={20} className="text-[#98FF98]" />
                  <span className="font-mono" data-testid="book-isbn">ISBN: {book.isbn}</span>
                </div>
                
                <div className="flex items-center space-x-3 text-[#F5F5F0]">
                  <DollarSign size={20} className="text-[#FF7F50]" />
                  <span className="text-2xl font-semibold" data-testid="book-price">{book.price}</span>
                </div>
              </div>
              
              <a 
                href={book.purchase_link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-coral px-8 py-4 rounded-full font-medium inline-flex items-center space-x-2 text-lg"
                data-testid="purchase-book-btn"
              >
                <span>Get This Book</span>
                <ExternalLink size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default BookDetailPage;