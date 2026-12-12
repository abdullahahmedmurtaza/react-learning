import { convertCurrency } from "../../convertCurrency";
import checkmarkImg from "../../assets/images/icons/checkmark.png";
import axios from 'axios';
import { useState } from "react";
function ProductsGrid({ products, loadCart }) {
  return (
    <>
      <div className="products-grid">
        {products.map((product) => {
          const[quantity, setQuantity] = useState();
          return (
            <div key={product.id} className="product-container">
              <div className="product-image-container">
                <img className="product-image" src={product.image} />
              </div>

              <div className="product-name limit-text-to-2-lines">
                {product.name};
              </div>

              <div className="product-rating-container">
                <img
                  className="product-rating-stars"
                  src={`images/ratings/rating-${product.rating.stars * 10}.png`}
                />
                <div className="product-rating-count link-primary">87</div>
              </div>

              <div className="product-price">
                {convertCurrency(product.priceCents)}
              </div>

              <div className="product-quantity-container">
                <select value={quantity} onChange={(event)=>{
                  // This is known as a controlled input.
                  // Where we use React in the middle of getting the quantity and setting it as a state.
                  const quantitySelected = Number(event.target.value);
                  setQuantity(quantitySelected);
                }}>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                </select>
              </div>

              <div className="product-spacer"></div>

              <div className="added-to-cart">
                <img src={checkmarkImg} />
                Added
              </div>

              <button className="add-to-cart-button button-primary" onClick={async ()=>{
                axios.post('/api/cart-items',{
                  productId: product.id,
                  quantity:1,
                });
                await loadCart();
              }}>
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default ProductsGrid;
