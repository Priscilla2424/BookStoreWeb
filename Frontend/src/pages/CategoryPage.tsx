import { useParams, NavLink } from "react-router-dom";
import React from "react";
import "./CategoryPage.css";
import CategoryBookList from "../components/CategoryBookList";
import { useCategoryContext } from "../contexts/CategoryContext";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const displayName = categoryName ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1) : "";
  const { categories } = useCategoryContext();
  React.useEffect(() => {
    if (categoryName) {
      try {
        sessionStorage.setItem("lastCategory", categoryName.toLowerCase());
      } catch (e) {}
    }
  }, [categoryName]);
  return (
    <div className="category-page container">
      <section className="category-hero">
        <div className="category-title">
          <h1>{displayName}</h1>
          <h2>Books</h2>
        </div>
        <nav className="subcategory-nav" aria-label={`${displayName} categories`}>
          <ul>
            {Array.isArray(categories) &&
              categories.map((c) => {
                return (
                  <li key={c.categoryId}>
                    <NavLink to={`/category/${c.name.toLowerCase()}`} className={({ isActive }) => (isActive ? "subnav-link is-active" : "subnav-link")} end>
                      {c.name}
                    </NavLink>
                  </li>
                );
              })}
          </ul>
        </nav>
      </section>

      <section className="book-list" aria-label={`${displayName} books`}>
        <CategoryBookList />
      </section>
    </div>
  );
}
