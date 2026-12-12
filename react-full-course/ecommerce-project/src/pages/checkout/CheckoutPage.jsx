import CheckoutHeader from "../../components/CheckoutHeader";
import { useState, useEffect } from "react";
import axios from "axios";
import "./CheckoutPage.css";
import OrderSummary from "./OrderSummary";
import PaymentSummary from "./PaymentSummary";
function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  useEffect(() => {
    async function fetchDeliveryOptions() {
      const response = await axios.get(
        "/api/delivery-options?expand=estimatedDeliveryTime",
      );
      setDeliveryOptions(response.data);
    }
    fetchDeliveryOptions();
  }, []);
  useEffect(() => {
    async function fetchPaymentSummary() {
      const response = await axios.get("/api/payment-summary");
      setPaymentSummary(response.data);
    }
    fetchPaymentSummary();
  }, [cart]);
  return (
    <>
      <link
        rel="icon"
        href="/images/cart-favicon.png"
        type="image/x-icon"
      ></link>
      <title>Checkout</title>
      <CheckoutHeader cart={cart} />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary
            cart={cart}
            deliveryOptions={deliveryOptions}
            loadCart={loadCart}
          />
          {/* PAYMENT SUMMARY */}
          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
        </div>
      </div>
    </>
  );
}

export default CheckoutPage;
