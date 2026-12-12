import "./OrdersPage.css";
import Header from "../../components/Header";
import axios from "axios";
import { useState, useEffect } from "react";
import OrdersGrid from "./OrdersGrid";
function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState(null);
  useEffect(() => {
    async function getOrders(){
      const response = await axios.get("/api/orders?expand=products")
      setOrders(response.data);
    }
    getOrders();
  }, []);
  return (
    <>
      <title>Orders</title>
      <link
        rel="icon"
        href="/images/orders-favicon.png"
        type="image/x-icon"
      ></link>
      <Header cart={cart} />
      <div className="orders-page">
        <div className="page-title">Your Orders</div>

      {/* ORDERS GRID */}
      <OrdersGrid orders={orders} loadCart={loadCart}/>
      </div>
    </>
  );
}
export default OrdersPage;
