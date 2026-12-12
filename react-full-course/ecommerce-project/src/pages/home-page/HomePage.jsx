import "./HomePage.css";
import Header from "../../components/Header";
// import { products } from "../../../starting-code/data/products.js";
import axios from "axios";
import { useEffect, useState } from "react";
import ProductsGrid from "./ProductsGrid";
import { useSearchParams } from "react-router";
function HomePage({ cart, loadCart }) {
  // Save the products data in an state
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search');
  // load all the products only once when the page loads --> put it inside useEffect.
  (useEffect(() => {
    async function getHomeData() {
      // fetch('http://localhost:3000/api/products').then((response)=>{
      //   return response.json();
      // }).then((data)=>{
      //     console.log(data);
      //   });

      // axios is a cleaner way to make requests to the backend.
      let response;
      if (search){
        response = await axios.get(`/api/products?search=${search}`);

      }else{
        response = await axios.get("/api/products");
      }
      setProducts(response.data);
    }
    getHomeData();
  }),
    [search]);
  return (
    <>
      <link
        rel="icon"
        href="/images/home-favicon.png"
        type="image/x-icon"
      ></link>
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
export default HomePage;
