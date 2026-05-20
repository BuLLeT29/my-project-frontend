import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Book, BookOpen, Info, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const Navigation = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="glass-nav fixed top-0 left-0 right-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3" data-testid="nav-logo">
            <img 
              src="https://customer-assets.emergentagent.com/job_cd20b0a7-03cf-49ec-b8ac-7afcc80b8512/artifacts/j8jse3wa_image.png" 
              alt="Atlas Lore" 
              className="h-12 w-auto"
            />
          </Link>
          
          <div className="flex items-center space-x-8">
            <Link 
              to="/" 
              className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
                isActive('/') ? 'text-[#98FF98]' : 'text-[#F5F5F0] hover:text-[#98FF98]'
              }`}
              data-testid="nav-home"
            >
              <Book size={18} />
              <span>Home</span>
            </Link>
            
            <Link 
              to="/genres" 
              className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
                isActive('/genres') || location.pathname.startsWith('/genres/') ? 'text-[#98FF98]' : 'text-[#F5F5F0] hover:text-[#98FF98]'
              }`}
              data-testid="nav-genres"
            >
              <BookOpen size={18} />
              <span>Genres</span>
            </Link>
            
            <Link 
              to="/about" 
              className={`flex items-center space-x-2 text-sm font-medium transition-colors ${
                isActive('/about') ? 'text-[#98FF98]' : 'text-[#F5F5F0] hover:text-[#98FF98]'
              }`}
              data-testid="nav-about"
            >
              <Info size={18} />
              <span>About</span>
            </Link>
            
            {isAuthenticated && (
              <Link 
                to="/admin/dashboard" 
                className="flex items-center space-x-2 text-sm font-medium text-[#F5F5F0] hover:text-[#FF7F50] transition-colors"
                data-testid="nav-admin"
              >
                <User size={18} />
                <span>Admin</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;