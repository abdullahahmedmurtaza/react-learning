import { useState } from "react";
import { convertCurrency } from "../../convertCurrency";
import axios from "axios";
function CartItemDetails({ cartItem, loadCart }) {
  const [quantityUpdate, setQuantityUpdate] = useState(false);
  const [textboxQuantity, setTextboxQuantity] = useState(cartItem.quantity);
  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };
  const updateCartItem = async () => {
    if (quantityUpdate) {
      await axios.put(`/api/cart-items/${cartItem.productId}`, {
        productId: cartItem.productId,
        quantity: Number(textboxQuantity),
      });
      await loadCart();
      setQuantityUpdate(false);
    } else {
      setQuantityUpdate(true);
    }
  };
  return (
    <>
      <img className="product-image" src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">{cartItem.product.name}</div>
        <div className="product-price">
          {convertCurrency(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            <input
              className="update-quantity-input"
              type="text"
              style={{ display: quantityUpdate ? "inline" : "none" }}
              value={textboxQuantity}
              onChange={(event) => {
                setTextboxQuantity(event.target.value);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") updateCartItem();
                else if (event.key === "Escape") {
                  setTextboxQuantity(cartItem.quantity);
                  setQuantityUpdate(false);
                }
              }}
            />
            <span
              className="quantity-label"
              style={{ opacity: quantityUpdate ? 0 : 1 }}
            >
              {cartItem.quantity}
            </span>
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={updateCartItem}
          >
            Update
          </span>
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
    </>
  );
}
export default CartItemDetails;
