// To extract the URL params we can use the hook useParams from react-router.
import Header from "../../components/Header";
import "./TrackingPage.css";
import { Link, useParams } from "react-router";
import { useEffect,useState } from "react";
import axios from "axios";
import dayjs from "dayjs";
function TrackingPage() {
  const { orderId, productId } = useParams();

  // checking after extracting from the params.

  // console.log(orderId);
  // console.log(productId);
  const [order, setOrder] = useState(null);
  useEffect(() => {
    async function fetchTrackingData() {
      const response = await axios.get(`/api/orders/${orderId}?expand=products`);
      setOrder(response.data);
    }
    fetchTrackingData();
  }, [orderId]);

  if (!order) {
    return null;
  }

  const orderProduct = order.products.find((orderProduct) => {
    return orderProduct.productId === productId;
  });


  // Calculation of the progress
  
  const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs-order.orderTimeMs;
  console.log(totalDeliveryTimeMs);
  const timePassedMs = dayjs().valueOf(order.orderTimeMs);
  // const timePassedMs = totalDeliveryTimeMs * 0.3;
  console.log(timePassedMs);

  function calculateDeliveryPercent(){
    const deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
    return  deliveryPercent > 100? 100 : deliveryPercent;
  }



  return (
    <>
      <title>Tracking Page</title>
      <link
        rel="icon"
        href="/images/tracking-favicon.png"
        type="image/x-icon"
      />
      <Header />
      <div className="tracking-page">
        <div className="order-tracking">
          <Link className="back-to-orders-link link-primary" to="/orders">
            View all orders
          </Link>

          <div className="delivery-date">{dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}</div>

          <div className="product-info">
            {orderProduct.product.name}
          </div>

          <div className="product-info">Quantity: {orderProduct.product.quantity}</div>

          <img
            className="product-image"
            src={orderProduct.product.image}
          />

          <div className="progress-labels-container">
            <div className="progress-label">Preparing</div>
            <div className="progress-label current-status">Shipped</div>
            <div className="progress-label">Delivered</div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar" style={{width:`${calculateDeliveryPercent()}%`}}></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TrackingPage;
