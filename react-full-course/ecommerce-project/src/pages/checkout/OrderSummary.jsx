import DeliveryOptions from "./DeliveryOptions";
import dayjs from "dayjs";
import CartItemDetails from "../orders/CartItemDetails";
function OrderSummary({ deliveryOptions, cart }) {
  return (
    <>
      <div className="order-summary">
        {deliveryOptions.length > 0 &&
          cart.map((cartItem) => {
            const selectedDeliveryOption = deliveryOptions.find(
              (deliveryOption) => {
                return deliveryOption.id === cartItem.deliveryOptionId;
              },
            );
            return (
              <div key={cartItem.productId} className="cart-item-container">
                <div className="delivery-date">
                  Delivery date:{" "}
                  {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
                    "dddd, MMMM D",
                  )}
                </div>

                <div className="cart-item-details-grid">
                  {/* CART ITEM DETAILS */}
                  <CartItemDetails cartItem={cartItem}/>
                  {/* DELIVERY OPTIONS */}
                  <DeliveryOptions
                    deliveryOptions={deliveryOptions}
                    cartItem={cartItem}
                  />
                </div>
              </div>
            );
          })}
      </div>
    </>
  );
}
export default OrderSummary;
