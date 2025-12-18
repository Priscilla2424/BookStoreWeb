import "./ConfirmationPage.css";
import { asDollarsAndCents } from "../utils";
import { useOrderDetails } from "../contexts/OrderDetailsContext";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import "./ConfirmationPage.css";
import { BookItem } from "../types";

export default function ConfirmationPage() {
  const { orderDetails } = useOrderDetails();
  console.log("conf page order details", orderDetails);

  // If orderDetails is empty (user navigated here directly), show a friendly message
  if (!orderDetails || !orderDetails.order) {
    return (
      <div id="confirmation">
        <section id="confirmation-summary">
          <h1>Confirmation</h1>
          <p>No order found. If you just placed an order, try returning to the checkout or refresh.</p>
        </section>
      </div>
    );
  }

  const { cart } = useCart();
  const navigate = useNavigate();
  const getQuantity = (book: BookItem) => {
    const item = cart.items.find((item) => item.book.title === book.title);
    return item?.quantity;
  };

  const maskCard = (cc?: string) => {
    if (!cc) return "****";
    const digits = cc.replace(/\D/g, "");
    const last4 = digits.length > 4 ? digits.slice(-4) : digits;
    return `**** ${last4}`;
  };

  return (
    <div id="confirmation">
      <section id="confirmation-summary">
        <h1>Confirmation</h1>
        <p>Your confirmation number is {orderDetails.order.confirmationNumber}</p>
        <p>{new Date(orderDetails.order.dateCreated).toString()}</p>
      </section>
      <section id="confirmation-order-details">
        <table id="order-details-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {orderDetails.books.map((book) => (
              <tr key={book.title}>
                <td>{book.title}</td>
                <td>{getQuantity(book)}</td>
                {/* <td>${book.price * (getQuantity(book) || 1)}</td> */}
                <td>{asDollarsAndCents(book.price * (getQuantity(book) || 1))}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={2}>-- Delivery Surcharge --</td>
              <td>{asDollarsAndCents(cart.surcharge)}</td>
            </tr>
            <tr>
              <td colSpan={2}>
                <strong>Total</strong>
              </td>
              <td>
                <strong>{asDollarsAndCents(orderDetails.order.amount)}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <section id="customer-details">
        <h1>Customer Information</h1>
        <ul>
          <div>Name: {orderDetails.customer.customerName}</div>
          <div>Address: {orderDetails.customer.address}</div>
          <div>Email: {orderDetails.customer.email}</div>
          <div>Card number: {maskCard(orderDetails.customer.ccNumber)}</div>
        </ul>
      </section>
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <button type="button" className="button cta-button" onMouseDown={(e) => e.preventDefault()} onClick={() => navigate("/")}>
          Return to Home
        </button>
      </div>
    </div>
  );
}
