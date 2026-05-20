import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';
import SearchBar from '@/components/SearchBar';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const HomePage = () => {
  const [books, setBooks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [heroContent, setHeroContent] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [booksRes, genresRes, contentRes] = await Promise.all([
        axios.get(`${API_URL}/books`, { params: { limit: 6 } }),
        axios.get(`${API_URL}/genres`, { params: { limit: 10 } }),
        axios.get(`${API_URL}/content/hero_title`).catch(() => ({ data: { title: 'Stories That Shape the World', content: 'Discover timeless tales curated with precision and care.' } }))
      ]);
      
      setBooks(booksRes.data.data || booksRes.data);
      setGenres(genresRes.data.data || genresRes.data);
      setHeroContent(contentRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchTerm) => {
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#98FF98] text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-noise">
      <Navigation />
      
      {/* Hero Section */}
      <section 
        className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 hero-gradient overflow-hidden"
        data-testid="hero-section"
      >
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1667696721812-b64e0f7aa9b5?crop=entropy&cs=srgb&fm=jpg&q=85" 
            alt="" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto text-center fade-in">
          <div className="flex justify-center mb-6">
            <Sparkles size={32} className="text-[#98FF98]" />
          </div>
          <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight" data-testid="hero-title">
            {heroContent.title}
          </h1>
          <p className="text-xl text-[#A1A1AA] mb-8 max-w-2xl mx-auto" data-testid="hero-subtitle">
            {heroContent.content}
          </p>
          
          {/* Search Bar */}
          <div className="mb-8 flex justify-center">
            <SearchBar 
              placeholder="Search for books or authors..." 
              onSearch={handleSearch}
            />
          </div>
          
          <div className="flex justify-center space-x-4">
            <Link 
              to="/genres" 
              className="btn-mint px-8 py-3 rounded-full font-medium inline-flex items-center space-x-2"
              data-testid="explore-books-btn"
            >
              <span>Explore Our Books</span>
              <ArrowRight size={18} />
            </Link>
            <Link 
              to="/about" 
              className="btn-outline px-8 py-3 rounded-full font-medium"
              data-testid="our-story-btn"
            >
              Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" data-testid="featured-books-section">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-heading text-4xl font-bold">Featured Books</h2>
            <Link 
              to="/genres" 
              className="text-[#98FF98] hover:text-[#7FE67F] transition-colors inline-flex items-center space-x-2"
              data-testid="view-all-books-link"
            >
              <span>View All</span>
              <ArrowRight size={18} />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {books.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Genres Highlight */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 surface" data-testid="genres-section">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-4xl font-bold mb-12 text-center">Explore by Genre</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {genres.map(genre => (
              <Link 
                key={genre.id} 
                to={`/genres/${genre.slug}`} 
                className="p-8 border border-[#333333] rounded-lg hover:border-[#98FF98] transition-all group"
                data-testid={`genre-card-${genre.slug}`}
              >
                <h3 className="font-heading text-2xl font-semibold mb-3 group-hover:text-[#98FF98] transition-colors">
                  {genre.name}
                </h3>
                <p className="text-[#A1A1AA] text-sm">{genre.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" data-testid="about-preview-section">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-4xl font-bold mb-6">The Atlas Lore Mission</h2>
          <p className="text-lg text-[#A1A1AA] mb-8 leading-relaxed">
            In a world overflowing with noise, Atlas Lore was born from a quiet belief — 
            that stories still have the power to move mountains. We carry stories that shape the world.
          </p>
          <Link 
            to="/about" 
            className="btn-coral px-8 py-3 rounded-full font-medium inline-flex items-center space-x-2"
            data-testid="read-full-story-btn"
          >
            <span>Read Our Full Story</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;