// src/components/BookCard.jsx
import React from 'react';
import './BookCard.css';

const BookCard = ({ title, author, genre, year, description }) => {
  // Use the genre for a dynamic class for styling distinction
  const genreClass = `tag-${genre.toLowerCase().replace(/[^a-z0-9]/g, '')}`;

  return (
    <div className="book-card">
      <h3 className="book-title">{title}</h3>
      <p className="book-author">By: **{author}**</p>
      
      <div className="book-details">
        <span className={`book-genre ${genreClass}`}>{genre}</span>
        <span className="book-year">Published: {year}</span>
      </div>
      
      <p className="book-description">{description}</p>
    </div>
  );
};

export default BookCard;