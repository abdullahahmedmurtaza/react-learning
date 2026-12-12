import OrderDetailsGrid from "./OrderDetailsGrid";
import OrderHeader from "./OrderHeader";
function OrdersGrid({orders, loadCart}) {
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
                <OrderDetailsGrid order={order} loadCart={loadCart}/>
              </div>
            );
          })}
      </div>
    </>
  );
}
export default OrdersGrid;