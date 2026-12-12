import Product from "./Product";

function ProductsGrid({ products, loadCart, addToCart }) {
  return (
    <>
      <div className="products-grid">
        {products.map((product) => {

          return (
            // PRODUCT
            <Product key={product.id} product={product} loadCart={loadCart} addToCart={addToCart}/>
          );
        })}
      </div>
    </>
  );
}

export default ProductsGrid;
