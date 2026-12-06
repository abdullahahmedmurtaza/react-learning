import "./HomePage.css";
import Header from "../../components/Header";
// import { products } from "../../../starting-code/data/products.js";
import axios from "axios";
import { useEffect, useState } from "react";
import ProductsGrid from "./ProductsGrid";
function HomePage({ cart }) {
  // Save the products data in an state
  const [products, setProducts] = useState([]);

  // load all the products only once when the page loads --> put it inside useEffect.
  useEffect(() => {
    // fetch('http://localhost:3000/api/products').then((response)=>{
    //   return response.json();
    // }).then((data)=>{
    //     console.log(data);
    //   });

    // axios is a cleaner way to make requests to the backend.
    axios.get("/api/products").then((response) => {
      // console.log(response.data);
      setProducts(response.data);
    });
  }, []);
  return (
    <>
      <link
        rel="icon"
        href="/images/home-favicon.png"
        type="image/x-icon"
      ></link>
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} />
      </div>
    </>
  );
}
export default HomePage;
