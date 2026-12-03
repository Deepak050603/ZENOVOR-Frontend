
import { useState, useEffect } from "react";
import "./MyOrders.css";
import { getMyOrdersApi } from "../services/allApi";
import { useNavigate } from "react-router-dom";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      if (!token) return;

      try {
        const result = await getMyOrdersApi({
          Authorization: `Bearer ${token}`
        });

        setOrders(result.data.orders);

      } catch (error) {
        console.log("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="my-orders-page">
      <h1>MY ORDERS</h1>

      <p className="orders-subtitle">
        View and manage your recent purchases.
      </p>

      <div className="orders-list">

        {orders.length === 0 ? (
          <div className="no-orders">
            <h3>No Orders Yet</h3>
            <p>You haven't placed any orders yet.</p>
          </div>
        ) : (

          orders.map((order) => (
            <div
  className="order-card"
  key={order._id}
  onClick={() => navigate(`/order-details/${order._id}`)}
  style={{ cursor: "pointer" }}
>

              <div className="order-header">
                <div>
                  <p>Order ID</p>
                  <h3>#{order.orderNumber}</h3>
                </div>

                <span className={`order-status ${order.orderStatus.toLowerCase()}`}>
                  {order.orderStatus}
                </span>
              </div>

              <div className="order-details">

                <div>
                  <p>Products</p>

                  {order.items.map((item, index) => (
                    <h4 key={index}>
                      {item.name} ({item.size}) × {item.quantity}
                    </h4>
                  ))}
                </div>

                <div>
                  <p>Order Date</p>
                  <h4>
                    {new Date(order.createdAt).toLocaleDateString("en-IN")}
                  </h4>
                </div>

                <div>
                  <p>Total Quantity</p>
                  <h4>
                    {order.items.reduce(
                      (total, item) => total + item.quantity,
                      0
                    )}
                  </h4>
                </div>

                <div>
                  <p>Total Amount</p>
                  <h4>₹{order.totalAmount}</h4>
                </div>

              </div>

            </div>
          ))

        )}

      </div>
    </div>
  );
}

export default MyOrders;
