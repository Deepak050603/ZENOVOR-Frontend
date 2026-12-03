
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getOrderDetailsApi } from "../services/allApi";
import "./OrderDetails.css";
import { serverurl } from "../services/serverUrl";
import { Link } from "react-router-dom";

function OrderDetails() {

  const { id } = useParams();

  const [order, setOrder] = useState(null);

  useEffect(() => {

    const fetchOrderDetails = async () => {

      const token = localStorage.getItem("token");

      if (!token) return;

      try {

        const result = await getOrderDetailsApi(id, {
          Authorization: `Bearer ${token}`
        });

        setOrder(result.data.order);

      } catch (error) {
        console.log("Error fetching order details:", error);
      }

    };

    fetchOrderDetails();

  }, [id]);

  if (!order) {
    return (
      <div className="order-details-page">
        <h2>Loading order details...</h2>
      </div>
    );
  }

  return (
    <div className="order-details-page">
    <Link to="/my-orders" className="back-to-orders">
  ← Back to My Orders
</Link>
      <h1>ORDER DETAILS</h1>

      {/* Order Information */}
      <div className="order-info">
        <h2>Order #{order.orderNumber}</h2>
        <p>Order Date: {new Date(order.createdAt).toLocaleDateString("en-IN")}</p>
        <p>Order Status: {order.orderStatus}</p>
      </div>

      {/* Products */}
      <div className="order-products">
        <h2>Products Ordered</h2>

        {order.items.map((item, index) => (
          <div key={index} className="order-product">

            <img
  src={`${serverurl.replace("/api", "")}/uploads/${item.image}`}
  alt={item.name}
/>

            <div>
              <h3>{item.name}</h3>
              <p>Size: {item.size}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Price: ₹{item.price}</p>
            </div>

          </div>
        ))}
      </div>

      {/* Delivery Address */}
      <div className="delivery-details">
        <h2>Delivery Address</h2>
        <p>{order.deliveryInfo.fullName}</p>
        <p>{order.deliveryInfo.phoneNumber}</p>
        <p>{order.deliveryInfo.address}</p>
        <p>
          {order.deliveryInfo.city} - {order.deliveryInfo.pinCode}
        </p>
      </div>

      {/* Payment Details */}
      <div className="payment-details">
        <h2>Payment Information</h2>
        <p>Payment Method: {order.paymentMethod}</p>
        <p>Payment Status: {order.paymentStatus}</p>
      </div>

      {/* Order Summary */}
      <div className="order-summary">
        <h2>Order Summary</h2>
        <h3>Total Amount: ₹{order.totalAmount}</h3>
      </div>

    </div>
  );
}

export default OrderDetails;
