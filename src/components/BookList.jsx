import React from 'react'
import Book from "./Book";
import books from "../data/books";

const BookList = () => {
   return (
      <div className="book-grid">
         {books.map((item) => (
            <Book key={item.id} book={item} />
         ))}
      </div>
   )
}

export default BookList;
