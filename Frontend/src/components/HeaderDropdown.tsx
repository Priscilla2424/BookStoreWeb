import { Link } from "react-router-dom";
import "./HeaderDropdown.css";
import CategoryNavLinks from "./CategoryNavLinks";
export default function HeaderDropdown() {
  return (
    <div className="header-dropdown">
      <nav className="subnav">
        {
          <ul className="subnav-list">
            {/* <li>
              <a className="subnav-link is-active" href="new-releases.html">
                New Releases
              </a>
            </li> */}
            <li>
              <Link className="subnav-link best" to="/best-sellers">
                Best Sellers
              </Link>
            </li>
            <li className="has-dropdown">
              <span className="subnav-link">
                Category <i className="fa-solid fa-caret-down"></i>
              </span>
              <div className="dropdown-menu">
                <CategoryNavLinks />
              </div>
            </li>
            {/* <li>
              <a className="subnav-link" href="ebooks.html">
                Ebooks
              </a>
            </li> */}
          </ul>
        }
      </nav>
    </div>
  );
}
