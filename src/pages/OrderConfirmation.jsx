import { Link, useLocation } from "react-router-dom";
import "./OrderConfirmation.css";

function OrderConfirmation() {
    const location = useLocation();
const orderNumber = location.state?.orderNumber;
  return (
    <div className="confirmation-page">
      <div className="confirmation-container">

        <div className="success-icon">
          &#10003;
        </div>

        <h1>ORDER PLACED SUCCESSFULLY!</h1>

        <p className="confirmation-message">
          Thank you for shopping with ZENOVOR.
          Your order has been received successfully.
        </p>

        <div className="order-info">
          <p>Order Number</p>
          <h3>#{orderNumber || "N/A"}</h3>
        </div>

        <p className="delivery-message">
          We'll keep you updated about your order.
        </p>

        <Link to="/products" className="continue-shopping">
          CONTINUE SHOPPING
        </Link>

      </div>
    </div>
  );
}

export default OrderConfirmation;
