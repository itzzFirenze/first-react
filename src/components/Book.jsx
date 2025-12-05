import React from 'react'

const Book = (props) => {
   const { name, author, price, genre, img } = props.book;

   return (
      <div className='main'>
         <div className="card">
            <h2>{name}</h2>
            <img src={img} alt={name} />

            <p><strong>Price:</strong> ₹{price}</p>
            <p><strong>Author:</strong> {author}</p>
            <p><strong>Genre:</strong> {genre}</p>
         </div>
      </div>
   );
}


export default Book