import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const BookCard = ({ book }) => {
  return (
    <Link 
      to={`/books/${book.id}`} 
      className="book-card block group" 
      data-testid={`book-card-${book.id}`}
    >
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img 
          src={book.cover_image} 
          alt={book.title} 
          className="w-full h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
          <div className="flex items-center space-x-2 text-[#98FF98]">
            <span className="text-sm font-medium">View Details</span>
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
      
      <h3 className="font-heading text-xl font-semibold mb-2 text-[#F5F5F0] group-hover:text-[#98FF98] transition-colors" data-testid={`book-title-${book.id}`}>
        {book.title}
      </h3>
      <p className="text-[#A1A1AA] text-sm mb-2">{book.author}</p>
      <p className="text-[#F5F5F0] text-sm line-clamp-2">{book.description}</p>
    </Link>
  );
};

export default BookCard;