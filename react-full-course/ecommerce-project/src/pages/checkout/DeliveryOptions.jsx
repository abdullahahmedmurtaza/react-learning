import dayjs from "dayjs";
import { convertCurrency } from "../../convertCurrency";
function DeliveryOptions({ deliveryOptions, cartItem }) {
  return (
    <>
      <div className="delivery-options">
        <div className="delivery-options-title">Choose a delivery option:</div>
        {deliveryOptions.map((deliveryOption) => {
          return (
            <div key={deliveryOption.id} className="delivery-option">
              <input
                type="radio"
                defaultChecked={deliveryOption.id === cartItem.deliveryOptionId}
                className="delivery-option-input"
                name={`delivery-option-${cartItem.productId}`}
              />
              <div>
                <div className="delivery-option-date">
                  {dayjs(deliveryOption.estimatedDeliveryTimeMs).format(
                    "dddd MMMM D",
                  )}
                </div>
                <div className="delivery-option-price">
                  {deliveryOption.priceCents > 0
                    ? `${convertCurrency(deliveryOption.priceCents)} - Shipping`
                    : "FREE Shipping"}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default DeliveryOptions;
