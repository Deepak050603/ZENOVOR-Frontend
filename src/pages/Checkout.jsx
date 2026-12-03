import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

import {
  createOrderApi,
  createRazorpayOrderApi,
  verifyPaymentApi
} from "../services/allApi";
import "./Checkout.css";


function Checkout() {
    const navigate = useNavigate();
   const { cart, clearCart } = useContext(CartContext);
    const [popup, setPopup] = useState({
  show: false,
  message: "",
  type: "error"
});
    const [deliveryInfo, setDeliveryInfo] = useState({
  fullName: "",
  email: "",
  phoneNumber: "",
  address: "",
  city: "",
  pinCode: ""
});

const showPopup = (message, type = "error") => {
  setPopup({
    show: true,
    message,
    type
  });
};

const handleChange = (e) => {
  setDeliveryInfo({
    ...deliveryInfo,
    [e.target.name]: e.target.value
  });
};

const validateForm = () => {
  const { fullName, email, phoneNumber, address, city, pinCode } = deliveryInfo;

  if (!fullName || !email || !phoneNumber || !address || !city || !pinCode) {
    showPopup("Please fill in all delivery details");
    return false;
  }

  if (!/^\S+@\S+\.\S+$/.test(email)) {
    showPopup("Please enter a valid email address");
    return false;
  }

  if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
    showPopup("Please enter a valid 10-digit Indian mobile number");
    return false;
  }

  if (!/^\d{6}$/.test(pinCode)) {
    showPopup("Please enter a valid 6-digit PIN code");
    return false;
  }

  return true;
};

const handlePlaceOrder = async () => {
  if (!validateForm()) return;

  const token = localStorage.getItem("token");

  if (!token) {
    showPopup("Please login to continue with your order.");
    navigate("/login");
    return;
  }

  const headers = {
    Authorization: `Bearer ${token}`
  };

  try {
    // Step 1: Create ZENOVOR pending order
    const orderResult = await createOrderApi(
      { deliveryInfo },
      headers
    );

    const orderId = orderResult.data.order._id;
    console.log("Step 1: ZENOVOR order created");
console.log("Order ID:", orderId);

    // Step 2: Create Razorpay payment order
    const paymentResult = await createRazorpayOrderApi(
      { orderId },
      headers
    );
    console.log("Step 2: Razorpay order created");
console.log("Payment response:", paymentResult.data);

    const { keyId, razorpayOrder } = paymentResult.data;

    // Step 3: Open Razorpay Checkout
    const options = {
      key: keyId,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      name: "ZENOVOR",
      description: "Order Payment",
      order_id: razorpayOrder.id,

      handler: async function (response) {
        try {
          // Step 4: Verify payment
          const verificationResult = await verifyPaymentApi(
            {
              orderId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            },
            headers
          );

          if (verificationResult.status === 200) {
  await clearCart();
  window.dispatchEvent(new Event("ordersUpdated"));

  navigate("/order-confirmation", {
    state: {
      orderNumber: orderResult.data.order.orderNumber
    }
  });
}

        } catch (error) {
          showPopup(
            error.response?.data?.message ||
            "Payment verification failed. Please contact support."
          );
        }
      },

      theme: {
        color: "#222222"
      }
    };

    const razorpay = new window.Razorpay(options);

    razorpay.open();

  } catch (error) {
      console.log("Payment initiation error:", error);
    showPopup(
      error.response?.data?.message ||
      "Unable to initiate payment. Please try again."
    );
  }
};

const subtotal = cart.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

const shipping = 0;

const total = subtotal + shipping;
  return (
    <div className="checkout-page">
      <h1>CHECKOUT</h1>

      <div className="checkout-container">

        <div className="checkout-form">
          <h2>Delivery Information</h2>

          <label>Full Name</label>
<input
  type="text"
  name="fullName"
  placeholder="Enter your full name"
  value={deliveryInfo.fullName}
  onChange={handleChange}
/>

<label>Email Address</label>
<input
  type="email"
  name="email"
  placeholder="Enter your email"
  value={deliveryInfo.email}
  onChange={handleChange}
/>

<label>Phone Number</label>
<input
  type="tel"
  name="phoneNumber"
  placeholder="Enter your phone number"
  value={deliveryInfo.phoneNumber}
  onChange={handleChange}
/>

<label>Address</label>
<textarea
  name="address"
  placeholder="Enter your delivery address"
  value={deliveryInfo.address}
  onChange={handleChange}
></textarea>

<div className="address-row">
  <div>
    <label>City</label>
    <input
      type="text"
      name="city"
      placeholder="City"
      value={deliveryInfo.city}
      onChange={handleChange}
    />
  </div>

  <div>
    <label>PIN Code</label>
    <input
      type="text"
      name="pinCode"
      placeholder="PIN Code"
      value={deliveryInfo.pinCode}
      onChange={handleChange}
    />
  </div>
</div>

        <h2>Payment Method</h2>

<div className="payment-option">
  <input
    type="radio"
    name="payment"
    value="online"
    checked
    readOnly
  />
  <span>Online Payment</span>
</div>
        </div>

     <div className="checkout-summary">
  <h2>Order Summary</h2>

  {cart.map((item) => (
    <div key={`${item._id}-${item.size}`}>
      <span>
        {item.name} ({item.size}) × {item.quantity}
      </span>
      <span>₹{item.price * item.quantity}</span>
    </div>
  ))}

  <div>
    <span>Shipping</span>
    <span>Free</span>
  </div>

  <hr />

  <div className="checkout-total">
    <strong>Total</strong>
    <strong>₹{total}</strong>
  </div>

<button
  className="place-order-btn"
  onClick={handlePlaceOrder}
>
  Place Order
</button>
</div>

      </div>
      {popup.show && (
  <div className="checkout-popup-overlay">
    <div className={`checkout-popup ${popup.type}`}>
      <span className="popup-icon">
        {popup.type === "error" ? "!" : "✓"}
      </span>

      <h3>{popup.type === "error" ? "Oops!" : "Success!"}</h3>

      <p>{popup.message}</p>

      <button onClick={() => setPopup({ ...popup, show: false })}>
        OK
      </button>
    </div>
  </div>
)}
    </div>
  );
}

export default Checkout;
