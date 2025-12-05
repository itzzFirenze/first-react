import sh from '../assets/sh.jpg';
import tr from '../assets/tr.jpg';
import ac from "../assets/ac.jpg";
import hp from "../assets/hp.webp";
import got from "../assets/got.jpg";


const books = [
   {
      id: 1,
      name: "Sherlock Holmes",
      author: "Arthur Conan Doyle",
      price: 399,
      genre: "Detective Fiction",
      img: sh
   },
   {
      id: 2,
      name: "Shadow of the Tomb Raider",
      author: "S. D. Perry",
      price: 499,
      genre: "Action-Adventure / Game Novelization",
      img: tr
   },
   {
      id: 3,
      name: "Assassin's Creed: Brotherhood",
      author: "Oliver Bowden",
      price: 450,
      genre: "Historical Fantasy / Action-Adventure",
      img: ac
   },
   {
      id: 4,
      name: "Harry Potter and the Philosopher's Stone",
      author: "J. K. Rowling",
      price: 550,
      genre: "Fantasy",
      img: hp
   },
   {
      id: 5,
      name: "A Game of Thrones",
      author: "George R. R. Martin",
      price: 799,
      genre: "Epic Fantasy",
      img: got
   }
]

export default books