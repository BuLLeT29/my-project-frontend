import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart3, TrendingUp, Eye, Book, Library } from 'lucide-react';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AnalyticsDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [popularBooks, setPopularBooks] = useState([]);
  const [popularGenres, setPopularGenres] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const token = localStorage.getItem('atlas_token');
      const headers = { Authorization: `Bearer ${token}` };
      
      const [overviewRes, booksRes, genresRes] = await Promise.all([
        axios.get(`${API_URL}/analytics/overview`, { headers }),
        axios.get(`${API_URL}/analytics/popular-books?limit=10`, { headers }),
        axios.get(`${API_URL}/analytics/popular-genres?limit=10`, { headers })
      ]);
      
      setOverview(overviewRes.data);
      setPopularBooks(booksRes.data);
      setPopularGenres(genresRes.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-[#98FF98] text-xl">Loading analytics...</div>
      </div>
    );
  }

  return (
    <div data-testid="analytics-dashboard">
      <div className="flex items-center space-x-3 mb-8">
        <BarChart3 size={32} className="text-[#98FF98]" />
        <h1 className="font-heading text-4xl font-bold">Analytics Dashboard</h1>
      </div>
      
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="surface p-6 rounded-lg border border-[#333333]" data-testid="total-books-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#A1A1AA] text-sm font-medium">Total Books</h3>
            <Book size={24} className="text-[#98FF98]" />
          </div>
          <p className="font-heading text-4xl font-bold">{overview?.total_books || 0}</p>
        </div>
        
        <div className="surface p-6 rounded-lg border border-[#333333]" data-testid="total-genres-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#A1A1AA] text-sm font-medium">Total Genres</h3>
            <Library size={24} className="text-[#FF7F50]" />
          </div>
          <p className="font-heading text-4xl font-bold">{overview?.total_genres || 0}</p>
        </div>
        
        <div className="surface p-6 rounded-lg border border-[#333333]" data-testid="book-views-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#A1A1AA] text-sm font-medium">Book Views</h3>
            <Eye size={24} className="text-[#98FF98]" />
          </div>
          <p className="font-heading text-4xl font-bold">{overview?.total_book_views || 0}</p>
        </div>
        
        <div className="surface p-6 rounded-lg border border-[#333333]" data-testid="total-views-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#A1A1AA] text-sm font-medium">Total Views</h3>
            <TrendingUp size={24} className="text-[#FF7F50]" />
          </div>
          <p className="font-heading text-4xl font-bold">{overview?.total_views || 0}</p>
        </div>
      </div>
      
      {/* Popular Books and Genres */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Popular Books */}
        <div className="surface p-6 rounded-lg border border-[#333333]">
          <h2 className="font-heading text-2xl font-semibold mb-6 flex items-center space-x-2">
            <TrendingUp size={24} className="text-[#98FF98]" />
            <span>Most Viewed Books</span>
          </h2>
          
          {popularBooks.length > 0 ? (
            <div className="space-y-4">
              {popularBooks.map((item, index) => (
                <div 
                  key={item.entity_id} 
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-[#1A1A1A] transition-colors"
                  data-testid={`popular-book-${index}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#98FF98]/10 text-[#98FF98] font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-medium">{item.entity_name}</h3>
                      <p className="text-sm text-[#A1A1AA]">{item.view_count} views</p>
                    </div>
                  </div>
                  <Eye size={18} className="text-[#A1A1AA]" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[#A1A1AA] text-center py-8">No book views yet</p>
          )}
        </div>
        
        {/* Popular Genres */}
        <div className="surface p-6 rounded-lg border border-[#333333]">
          <h2 className="font-heading text-2xl font-semibold mb-6 flex items-center space-x-2">
            <TrendingUp size={24} className="text-[#FF7F50]" />
            <span>Most Viewed Genres</span>
          </h2>
          
          {popularGenres.length > 0 ? (
            <div className="space-y-4">
              {popularGenres.map((item, index) => (
                <div 
                  key={item.entity_id} 
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-[#1A1A1A] transition-colors"
                  data-testid={`popular-genre-${index}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#FF7F50]/10 text-[#FF7F50] font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-medium">{item.entity_name}</h3>
                      <p className="text-sm text-[#A1A1AA]">{item.view_count} views</p>
                    </div>
                  </div>
                  <Eye size={18} className="text-[#A1A1AA]" />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[#A1A1AA] text-center py-8">No genre views yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
