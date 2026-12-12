import DeliveryOptions from "./DeliveryOptions";
import CartItemDetails from "./CartItemDetails";
import DeliveryDate from "./DeliveryDate";
import findSelectedDeliveryOption from "../../findSelectedDeliveryOption";
function OrderSummary({ deliveryOptions, cart, loadCart }) {
  return (
    <>
      <div className="order-summary">
        {deliveryOptions.length > 0 &&
          cart.map((cartItem) => {
            // find selected delivery option method.
            const selectedDeliveryOption = findSelectedDeliveryOption(deliveryOptions,cartItem);
            return (
              <div key={cartItem.productId} className="cart-item-container">
                {/* DELIVERY DATE */}
                <DeliveryDate selectedDeliveryOption={selectedDeliveryOption}/>

                <div className="cart-item-details-grid">
                  {/* CART ITEM DETAILS */}
                  <CartItemDetails cartItem={cartItem} loadCart={loadCart}/>
                  {/* DELIVERY OPTIONS */}
                  <DeliveryOptions
                    deliveryOptions={deliveryOptions}
                    cartItem={cartItem}
                    loadCart={loadCart}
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
