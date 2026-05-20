import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { BookMarked } from 'lucide-react';

const API_URL = `${process.env.REACT_APP_BACKEND_URL}/api`;

const AboutPage = () => {
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await axios.get(`${API_URL}/content/about_story`);
      setTitle(response.data.title);
      setContent(response.data.content);
    } catch (error) {
      console.error('Error fetching content:', error);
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

  return (
    <div className="min-h-screen bg-noise">
      <Navigation />
      
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8" data-testid="about-page">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-8">
            <BookMarked size={48} className="text-[#FF7F50]" />
          </div>
          
          <h1 className="font-heading text-5xl sm:text-6xl font-bold text-center mb-12" data-testid="about-title">
            {title}
          </h1>
          
          <div 
            className="prose prose-lg max-w-none"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: '1.125rem',
              lineHeight: '1.8',
              color: '#F5F5F0'
            }}
            data-testid="about-content"
          >
            {content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="mb-6">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default AboutPage;