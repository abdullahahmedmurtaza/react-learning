import { convertCurrency } from "../../utils/convertCurrency";
import axios from "axios";
import { useNavigate } from "react-router";
function PaymentSummary({paymentSummary, loadCart}) {
  const navigate = useNavigate();
  const createOrder = async () => {
    await axios.post('/api/orders');
    loadCart();
    navigate('/orders');
  }

  return (
    <>
      <div className="payment-summary">
        <div className="payment-summary-title">Payment Summary</div>

        <div className="payment-summary-row" data-testid="payment-summary-row">
          <div>Items : ({paymentSummary && paymentSummary.totalItems})</div>
          <div className="payment-summary-money">
            {convertCurrency(paymentSummary && paymentSummary.productCostCents)}
          </div>
        </div>

        <div className="payment-summary-row" data-testid="payment-summary-row">
          <div>Shipping &amp; handling:</div>
          <div className="payment-summary-money">
            {convertCurrency(
              paymentSummary && paymentSummary.shippingCostCents,
            )}
          </div>
        </div>

        <div className="payment-summary-row subtotal-row" data-testid="payment-summary-row">
          <div>Total before tax:</div>
          <div className="payment-summary-money">
            {convertCurrency(
              paymentSummary && paymentSummary.totalCostBeforeTaxCents,
            )}
          </div>
        </div>

        <div className="payment-summary-row" data-testid="payment-summary-row">
          <div>Estimated tax (10%):</div>
          <div className="payment-summary-money">
            {convertCurrency(paymentSummary && paymentSummary.taxCents)}
          </div>
        </div>

        <div className="payment-summary-row total-row" data-testid="payment-summary-row">
          <div>Order total:</div>
          <div className="payment-summary-money">
            {convertCurrency(paymentSummary && paymentSummary.totalCostCents)}
          </div>
        </div>

        <button className="place-order-button button-primary" data-testid="place-order-button" onClick={createOrder}>
          Place your order
        </button>
      </div>
    </>
  );
}
export default PaymentSummary;