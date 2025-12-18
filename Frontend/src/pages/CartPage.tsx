import CartTable from "../components/CartTable";
import "./CartPage.css";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const { dispatch } = useCart();
  const navigate = useNavigate();

  return (
    <div className="cart-page">
      <h1>My Cart</h1>
      <div className="cart-actions">
        <div className="actions-inner">
          <button type="button" className="button" onMouseDown={(e) => e.preventDefault()} onClick={() => dispatch({ type: "CLEAR_CART" })}>
            Clear cart
          </button>
          <button
            type="button"
            className="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              try {
                const last = sessionStorage.getItem("lastCategory");
                if (last) {
                  navigate(`/category/${last}`);
                  return;
                }
              } catch (e) {}
              navigate("/");
            }}>
            Continue shopping
          </button>
        </div>
      </div>
      <CartTable />
    </div>
  );
}
