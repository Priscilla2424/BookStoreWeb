import "./CartTable.css";
import React from "react";
import { BookItem, ShoppingCartItem } from "../types";
import { bookImagePrefix, getSlug, asDollarsAndCents } from "../utils";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMinusCircle } from "@fortawesome/free-solid-svg-icons/faMinusCircle";
import { faPlusCircle } from "@fortawesome/free-solid-svg-icons/faPlusCircle";

function CartTable() {
  const { cart, dispatch } = useCart();
  const navigate = useNavigate();
  const cartItems = cart.items;

  // const formatMoney = (n: number) => n.toFixed(2);

  function CartBookImage({ book }: { book: BookItem }) {
    const slug = getSlug(book.title);
    const candidates = [`${bookImagePrefix}${slug}.png`, `${bookImagePrefix}${slug}.gif`, `${bookImagePrefix}${slug}.jpeg`, `${bookImagePrefix}${slug}.jpg`];
    const [idx, setIdx] = React.useState(0);
    const src = candidates[idx];
    const handleError = () => setIdx((i) => (i < candidates.length - 1 ? i + 1 : i));
    return (
      <div className="cart-book-image">
        <img className="cart" src={src} alt={book.title} onError={handleError} />
      </div>
    );
  }

  const cartBookQuantity = (item: ShoppingCartItem) => {
    const dec = () => dispatch({ type: "UPDATE_QUANTITY", book: item.book, quantity: Math.max(0, item.quantity - 1) });
    const inc = () => dispatch({ type: "UPDATE_QUANTITY", book: item.book, quantity: item.quantity + 1 });
    return (
      <div className="cart-book-quantity">
        <button type="button" className="icon-button dec-button" onClick={dec} aria-label={`Decrease ${item.book.title}`}>
          <FontAwesomeIcon icon={faMinusCircle} />
        </button>
        <span className="quantity">{item.quantity}</span>
        <button type="button" className="icon-button inc-button" onClick={inc} aria-label={`Increase ${item.book.title}`}>
          <FontAwesomeIcon icon={faPlusCircle} />
        </button>
      </div>
    );
  };

  return (
    <div className="cart-table">
      <ul className="cart2">
        <li className="table-heading">
          <div className="heading-book">Book</div>
          <div className="heading-price">Price</div>
          <div className="heading-quantity">Quantity</div>
          <div className="heading-subtotal">Amount</div>
        </li>
        {cartItems.length === 0 ? (
          <li className="cart-empty">Your cart is empty.</li>
        ) : (
          cartItems.map((item) => {
            const { book, quantity } = item;
            const subtotal = book.price * quantity;
            return (
              <React.Fragment key={book.title}>
                <li>
                  <CartBookImage book={book} />
                  <div className="cart-book-title">{book.title}</div>
                  <div className="cart-book-price">{asDollarsAndCents(book.price)}</div>
                  {cartBookQuantity(item)}
                  <div className="cart-book-subtotal">{asDollarsAndCents(subtotal)}</div>
                </li>
                <li className="line-sep" aria-hidden="true"></li>
              </React.Fragment>
            );
          })
        )}
      </ul>

      <div className="cart-summary">
        <div className="summary-inner">
          <div className="summary-label">Subtotal</div>
          <div className="summary-value">{asDollarsAndCents(cart.subtotal)}</div>
        </div>
      </div>
      <div className="actions-inner2">
        <button type="button" className="button button-chkout" onMouseDown={(e) => e.preventDefault()} onClick={() => navigate("/checkout")}>
          Checkout
        </button>
      </div>
    </div>
  );
}

export default CartTable;
