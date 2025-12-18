// import React from "react";
// import HomeCategoryList from "../components/HomeCategoryList";
import "./WelcomePage.css";
import { bookImagePrefix, siteImagePrefix, getSlug, apiUrl, asDollarsAndCents } from "../utils.ts";
// import { getBooksForCategory } from "../data";
import { useEffect, useState } from "react";
import axios from "axios";
import { BookItem } from "../types";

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

export default function WelcomePage() {
  // const bestSellerBooks = getBooksForCategory("BestSeller");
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
        <div className="banner">
          <img src={`${siteImagePrefix}welcome.png`} alt="welcomebanner" className="welcomebanner" />
        </div>
        <div className="section-spacer"></div>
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
          <div className="section-cta">
            <a className="btn btn-accent" href="#">
              Browse Books
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
