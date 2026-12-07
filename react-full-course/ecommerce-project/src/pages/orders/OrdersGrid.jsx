import OrderDetailsGrid from "./OrderDetailsGrid";
import OrderHeader from "./OrderHeader";
function OrdersGrid({orders}) {
  return (
    <>
      <div className="orders-grid">
        {orders &&
          orders.map((order) => {
            return (
              <div key={order.id} className="order-container">
                {/* ORDER HEADER */}
                <OrderHeader order={order}/>

                {/* ORDER DETAILS GRID */}
                <OrderDetailsGrid order={order}/>
              </div>
            );
          })}
      </div>
    </>
  );
}
export default OrdersGrid;