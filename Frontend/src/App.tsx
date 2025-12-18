// import { getCategories } from "./data";
// import { getBooksForCategory } from "./data";
import AppHeader from "./components/AppHeader";
import AppFooter from "./components/AppFooter";
import BestSellersPage from "./pages/BestSellersPage";
import WelcomePage from "./pages/WelcomePage";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import { apiUrl } from "./utils";
import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get(`${apiUrl}/categories`)
      .then((result) => setCategories(result.data))
      .catch(console.error);
  }, []);
  console.log("categories : ", categories);

  const location = useLocation();
  console.log(location.pathname);

  return (
    <div className="app">
      <AppHeader />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<WelcomePage />} />
          <Route path="/category/:categoryName" element={<CategoryPage />} />
          <Route path="/best-sellers" element={<BestSellersPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
        </Routes>
      </main>
      <AppFooter />
    </div>
  );
}
