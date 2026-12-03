
import { useContext } from "react";
import "./Cart.css";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { serverurl } from "../services/serverUrl";

function Cart() {
  const navigate = useNavigate();

  const { cart, removeFromCart, updateQuantity } =
    useContext(CartContext);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>YOUR SHOPPING CART</h1>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛍</div>

          <h2>Your Cart is Empty</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
            Discover our collection and find your style.
          </p>

          <button
            className="continue-shopping-btn"
            onClick={() => navigate("/products")}
          >
            CONTINUE SHOPPING
          </button>
        </div>
      ) : (
        <div className="cart-container">
          <div>
            {cart.map((item) => (
              <div
                className="cart-item"
                key={`${item._id}-${item.size}`}
              >
                <div className="cart-image">
                  <img
                    src={`${serverurl.replace("/api", "")}/uploads/${item.image}`}
                    alt={item.name}
                  />
                </div>

                <div className="cart-item-details">
                  <h3>{item.name}</h3>

                  <p>Size: {item.size}</p>

                  <p>Price: ₹{item.price}</p>

                  <div className="cart-quantity">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          item.size,
                          item.quantity - 1
                        )
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item._id,
                          item.size,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromCart(item._id, item.size)
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div>
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div>
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <hr />

            <div className="cart-total">
              <strong>Total</strong>
              <strong>₹{subtotal}</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
