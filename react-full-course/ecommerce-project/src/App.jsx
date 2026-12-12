import "./App.css";
import HomePage from "./pages/home-page/HomePage";
import CheckoutPage from "./pages/checkout/CheckoutPage";
import OrdersPage from "./pages/orders/OrdersPage";
import TrackingPage from "./pages/tracking/TrackingPage";
import ErrorPage from "./pages/error/ErrorPage";
import { Routes, Route } from "react-router";
import { useState, useEffect } from "react";
import axios from "axios";
// Resetting using the backend.
window.axios = axios;

function App() {
  const [cart, setCart] = useState([]);
  // fetching the cart
  const loadCart = async () => {
    const response = await axios.get("/api/cart-items?expand=product");
    setCart(response.data);
  };
  useEffect(() => {
    const loadCartuseEffect = async () => {
      loadCart();
    };
    loadCartuseEffect();
  }, []);
  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
        <Route
          path="/checkout"
          element={<CheckoutPage cart={cart} loadCart={loadCart} />}
        />
        <Route
          path="/orders"
          element={<OrdersPage cart={cart} loadCart={loadCart} />}
        />
        {/* int the url the thing starting with : --> URL parameters
      They are used to save information directly in the URL. */}
        <Route
          path="/tracking/:orderId/:productId"
          element={<TrackingPage />}
        />
        <Route path="*" element={<ErrorPage cart={cart} />} />
      </Routes>
    </>
  );
}

export default App;
