import { isCreditCard, isMobilePhone } from "../validators";
// import { isMobilePhone } from "../validators";
//import { months, sleep, years } from '../utils';
//import { asDollarsAndCents } from "../utils";
import { months, sleep, years, asDollarsAndCents } from "../utils";
import "./CheckoutPage.css";

import { object, string, number, ValidationError } from "yup";
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import { SelectInput } from "../components/form/SelectInput";
import { TextInput } from "../components/form/TextInput";
import { useCart } from "../contexts/CartContext";
import { useOrderDetails } from "../contexts/OrderDetailsContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { OrderDetails, ServerErrorResponse } from "../types";
import { placeOrder } from "../services";
// Create an interface named FormValues to represent the form values.
interface FormValues {
  name: string;
  address: string;
  phone: string;
  email: string;
  ccNumber: string;
  ccExpiryMonth: number;
  ccExpiryYear: number;
}

// Create a constant named initialValues of type FormValues and set it to an object with the following properties:
const initialValues: FormValues = {
  name: "",
  address: "",
  phone: "",
  email: "",
  ccNumber: "",
  ccExpiryMonth: new Date().getMonth() + 1,
  ccExpiryYear: new Date().getFullYear(),
};

// Define yearsArray as an array of years so it is evaluated only once.
// const yearsArray = years();

// Create a constant named validationSchema of type object and define the schema for the form values using the yup library.
const validationSchema = object({
  name: string().required("Please provide a name.").min(4, "Name must have at least 4 letters.").max(45, "Name can have at most 45 letters"),
  address: string().required("Please provide a Address.").min(4, "Address must have at least 4 letters.").max(45, "Address can have at most 45 letters"),
  phone: string()
    .required("Please provide a phone number.")
    .test("isMobilePhone", "Please provide a valid phone number.", (value) => isMobilePhone(value || "")),
  email: string()
    .required("Please provide an email address.")
    .email("Please provide a valid email address.")
    .test("has-tld", "Please provide a valid email address.", (value) => {
      if (!value) return false;
      const [, domain] = value.split("@");
      return !!(domain && domain.includes("."));
    }),
  ccNumber: string()
    .required("Please provide a credit card number.")
    .test("isCreditCard", "Please provide a valid credit card number.", (value) => isCreditCard(value || "")),
  ccExpiryMonth: number(),
  ccExpiryYear: number(),
});

// const [checkoutStatus, setCheckoutStatus] = useState<string>("");
// const [serverErrorMessage, setServerErrorMessage] = useState<string>("An unexpected error occurred on the server, please try again.");

export default function CheckoutPage() {
  const { cart } = useCart();
  const navigate = useNavigate();
  const { dispatch } = useOrderDetails();

  // Track the checkout status using a state variable.
  const [checkoutStatus, setCheckoutStatus] = useState<string>("");
  const [serverErrorMessage, setServerErrorMessage] = useState<string>("An unexpected error occurred on the server, please try again.");

  const handleSubmit = async (values: FormValues, actions: FormikHelpers<FormValues>) => {
    console.log("Submit order");
    await sleep(1000);
    const result = await validationSchema.validate(values, { abortEarly: false }).catch((err) => err);
    if (result instanceof ValidationError) {
      setCheckoutStatus("ERROR");
      actions.setSubmitting(false);
    } else {
      setCheckoutStatus("PENDING");
      const placeOrderResponse: OrderDetails | ServerErrorResponse = await placeOrder(cart, {
        name: values.name,
        address: values.address,
        phone: values.phone,
        email: values.email,
        ccNumber: values.ccNumber,
        ccExpiryMonth: values.ccExpiryMonth,
        ccExpiryYear: values.ccExpiryYear,
      });
      if ("error" in placeOrderResponse) {
        setCheckoutStatus("SERVER_ERROR");
        setServerErrorMessage(placeOrderResponse.message);
        console.log("Error placing order", placeOrderResponse);
      } else {
        // placeOrder returned the OrderDetails object which includes order.confirmationNumber
        // store it into the OrderDetailsContext so ConfirmationPage can read it
        dispatch({ type: "UPDATE", orderDetails: placeOrderResponse });
        setCheckoutStatus("OK");
        await sleep(1000);
        navigate("/confirmation");
      }
    }
  };

  return (
    <div className="checkout-page hero-area">
      {cart.empty && (
        <div className="checkout-page-empty">
          <h1> Add items to your cart </h1>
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
      )}

      {!cart.empty && (
        <section className="checkout-page-body">
          <section className="checkout-page-form-and-details">
            <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit} validateOnChange={false} validateOnBlur={true}>
              {({ isSubmitting }) => (
                <Form>
                  <h1> Check out </h1>
                  <div>
                    <label htmlFor="name">Name:</label>
                    <Field type="text" name="name" />
                    <ErrorMessage className="checkout-field-error" name="name" component="span" />
                  </div>

                  <TextInput label="Address" name="address" />

                  <TextInput label="Phone" name="phone" />

                  <TextInput label="Email" name="email" type="email" />

                  <TextInput label="Credit Card" name="ccNumber" />

                  <div className="exp-row">
                    <label className="exp-label">Expire Date (Month/Year): </label>
                    <SelectInput label="" name="ccExpiryMonth" options={months()} />
                    <SelectInput label="" name="ccExpiryYear" options={years()} />
                  </div>

                  <div className="checkout-subtotal">
                    <div className="subtotal-label">
                      Your credit card will be charged
                      <div className="subtotal-subtext">(includes delivery surcharge of {asDollarsAndCents(cart.surcharge)})</div>
                    </div>
                    <div className="subtotal-value">{asDollarsAndCents(cart.total)}</div>
                  </div>

                  <button type="submit" className="button cta-button" disabled={isSubmitting || checkoutStatus === "PENDING"}>
                    {isSubmitting ? <FontAwesomeIcon icon={faSpinner} spin /> : "Submit"}
                  </button>
                </Form>
              )}
            </Formik>
          </section>

          {checkoutStatus != "" && (
            <section className="checkoutStatusBox">
              {checkoutStatus === "ERROR" && <div>Error: Please fix the problems above and try again.</div>}
              {checkoutStatus === "PENDING" && <div>Processing...</div>}
              {checkoutStatus === "OK" && <div>Order placed...</div>}
              {checkoutStatus === "SERVER_ERROR" && serverErrorMessage && (
                <div>
                  {/* show the server-provided message */}
                  <div style={{ fontWeight: 600 }}>Error: {serverErrorMessage}</div>
                  {/* keep the generic fallback too */}
                  <div>An unexpected error occurred, please try again.</div>
                </div>
              )}
            </section>
          )}
        </section>
      )}
    </div>
  );
}
