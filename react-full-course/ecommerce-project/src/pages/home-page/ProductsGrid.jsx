import Product from "./Product";

function ProductsGrid({ products, loadCart }) {
  return (
    <>
      <div className="products-grid">
        {products.map((product) => {

          return (
            // PRODUCT
            <Product key={product.id} product={product} loadCart={loadCart} />
          );
        })}
      </div>
    </>
  );
}

export default ProductsGrid;
