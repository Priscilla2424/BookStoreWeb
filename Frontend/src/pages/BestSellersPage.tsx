// import React from "react";
// import { getBooksForCategory } from "../data";
import { bookImagePrefix } from "../utils";
import { getSlug, apiUrl } from "../utils";
import "./WelcomePage.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { BookItem } from "../types";
import { asDollarsAndCents } from "../utils";

function getBookImageCandidates(title: string) {
  const slug = getSlug(title);
  return [`${bookImagePrefix}${slug}.png`, `${bookImagePrefix}${slug}.gif`, `${bookImagePrefix}${slug}.jpeg`, `${bookImagePrefix}${slug}.jpg`];
}

function BookCover({ title, author }: { title: string; author: string }) {
  const candidates = getBookImageCandidates(title);
  const [idx, setIdx] = useState(0);
  const src = candidates[idx];
  const handleError = () => {
    setIdx((i) => (i < candidates.length - 1 ? i + 1 : i));
  };
  return <img src={src} alt={`${title} by ${author}`} className="book-cover" onError={handleError} />;
}

export default function BestSellersPage() {
  const [books, setBooks] = useState<BookItem[]>([]);
  useEffect(() => {
    axios
      .get(`${apiUrl}/categories/name/bestseller/books/`)
      .then((res) => setBooks(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="home-page">
      <section className="container">
        <div className="home-section">
          <h2 className="section-title">Best Sellers</h2>
          <ul className="book-grid" role="list">
            {books.map((book) => (
              <li className="book-card" key={book.bookId}>
                <a className="cover-link" href="#">
                  <BookCover title={book.title} author={book.author} />
                </a>
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">{book.author}</p>

                <p className="book-price">{asDollarsAndCents(book.price)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
