import DeliveryOptions from "./DeliveryOptions";
import dayjs from "dayjs";
import CartItemDetails from "./CartItemDetails";
import DeliveryDate from "./DeliveryDate";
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
                {/* DELIVERY DATE */}
                <DeliveryDate selectedDeliveryOption={selectedDeliveryOption}/>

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
