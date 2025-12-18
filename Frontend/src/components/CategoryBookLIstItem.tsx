import { useState } from "react";
import { BookItem } from "../types";
import { getSlug, bookImagePrefix, asDollarsAndCents } from "../utils";
import "./CategoryBookListItem.css";
import { useCart } from "../contexts/CartContext";

function getBookImageCandidates(title: string) {
  const slug = getSlug(title);
  return [`${bookImagePrefix}${slug}.png`, `${bookImagePrefix}${slug}.gif`, `${bookImagePrefix}${slug}.jpeg`, `${bookImagePrefix}${slug}.jpg`];
}

export default function CategoryBookListItem(props: { book: BookItem }) {
  const imageCandidates = getBookImageCandidates(props.book.title);
  const [imgSrc, setImgSrc] = useState(imageCandidates[0]);
  const [imgIndex, setImgIndex] = useState(0);

  const { dispatch } = useCart();
  const handleAddToCart = () => {
    dispatch({ type: "ADD_BOOK", book: props.book });
  };

  const handleImgError = () => {
    if (imgIndex < imageCandidates.length - 1) {
      setImgIndex(imgIndex + 1);
      setImgSrc(imageCandidates[imgIndex + 1]);
    }
  };

  return (
    <div className="book-box">
      <div className="book-image">
        <img src={imgSrc} alt={props.book.title} height="200" width="auto" onError={handleImgError} />
        {props.book.isPublic && <span className="look-inside">Read Now</span>}
      </div>
      <div className="book-info">
        <div className="book-title">{props.book.title}</div>
        <div className="book-author">{props.book.author}</div>
        <div className="book-price">{asDollarsAndCents(props.book.price)}</div>
      </div>
      <div className="book-actions">
        <button className="button" onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
