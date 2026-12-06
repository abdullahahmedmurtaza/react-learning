import CheckoutHeader from "../../components/CheckoutHeader";
import { convertCurrency } from "../../convertCurrency";
import { useState, useEffect } from "react";
import axios from "axios";
import "./CheckoutPage.css";
import OrderSummary from "./OrderSummary";
function CheckoutPage({ cart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  useEffect(() => {
    axios
      .get("/api/delivery-options?expand=estimatedDeliveryTime")
      .then((response) => {
        setDeliveryOptions(response.data);
      });
    axios.get("/api/payment-summary").then((response) => {
      setPaymentSummary(response.data);
    });
  }, []);
  return (
    <>
      <link
        rel="icon"
        href="/images/cart-favicon.png"
        type="image/x-icon"
      ></link>
      <title>Checkout</title>
      <CheckoutHeader />
      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} />
          <div className="payment-summary">
            <div className="payment-summary-title">Payment Summary</div>

            <div className="payment-summary-row">
              <div>Items ({paymentSummary && paymentSummary.totalItems}):</div>
              <div className="payment-summary-money">
                {convertCurrency(
                  paymentSummary && paymentSummary.productCostCents,
                )}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Shipping &amp; handling:</div>
              <div className="payment-summary-money">
                {convertCurrency(
                  paymentSummary && paymentSummary.shippingCostCents,
                )}
              </div>
            </div>

            <div className="payment-summary-row subtotal-row">
              <div>Total before tax:</div>
              <div className="payment-summary-money">
                {convertCurrency(
                  paymentSummary && paymentSummary.totalCostBeforeTaxCents,
                )}
              </div>
            </div>

            <div className="payment-summary-row">
              <div>Estimated tax (10%):</div>
              <div className="payment-summary-money">
                {convertCurrency(paymentSummary && paymentSummary.taxCents)}
              </div>
            </div>

            <div className="payment-summary-row total-row">
              <div>Order total:</div>
              <div className="payment-summary-money">
                {convertCurrency(
                  paymentSummary && paymentSummary.totalCostCents,
                )}
              </div>
            </div>

            <button className="place-order-button button-primary">
              Place your order
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CheckoutPage;
