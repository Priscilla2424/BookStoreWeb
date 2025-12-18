import HeaderDropdown from "./HeaderDropdown";
import { Link } from "react-router-dom";
import "./AppHeader.css";
import { siteImagePrefix } from "../utils.ts";
import { useCart } from "../contexts/CartContext";

export default function AppHeader() {
  const { cart } = useCart();

  return (
    <header className="site-header container">
      <div className="header-top">
        <section className="bookstore-logo">
          <Link to="/" aria-label="Home">
            <img src={`${siteImagePrefix}logo.png`} alt="Bookstore Logo" />
          </Link>
        </section>

        <section className="bookstore-title">
          <Link to="/" className="text-logo-link" aria-label="Home">
            <h1 className="text-logo1">Vitamin</h1>
            <h2 className="text-logo2">Book</h2>
          </Link>
        </section>

        <section className="header-search-bar">
          <form className="search" role="search" aria-label="Site search" onSubmit={(e) => e.preventDefault()}>
            <div className="search-bar">
              <input type="search" placeholder="Search books, authors" aria-label="Search books, authors" />
              <button type="submit" aria-label="Search" className="search-icon">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </div>
          </form>
        </section>

        <section className="header-login_cart">
          <Link to="/login" className="login">
            Log in
          </Link>
          <Link to="/cart" className="cart" aria-label="Cart">
            <i className="fa-solid fa-cart-shopping"></i>
            <span className="cart-badge" aria-live="polite">
              {cart ? cart.numberOfItems : 0}
            </span>
          </Link>
        </section>
      </div>

      <HeaderDropdown />
    </header>
  );
}
