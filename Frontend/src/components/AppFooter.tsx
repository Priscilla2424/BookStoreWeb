import { Link } from "react-router-dom";
import "./AppFooter.css";
export default function AppFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top container">
        <section className="links">
          <Link to="/">About</Link>
          <Link to="/">Contact</Link>
          <Link to="/">Refunds and returns</Link>
        </section>
        <section className="social-media-icons">
          <a className="instagram" href="#" aria-label="instagram">
            <i className="fa-brands fa-instagram"></i>
          </a>
          <a className="facebook" href="#" aria-label="facebook">
            <i className="fa-brands fa-square-facebook"></i>
          </a>
        </section>
      </div>
      <section className="copyright container">
        <p>Copyright 2025 - 2026 VitaminBook. All rights reserved.</p>
      </section>
    </footer>
  );
}
