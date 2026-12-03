
import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { getMyOrdersApi } from "../services/allApi";

function Navbar() {
  const { cart } = useContext(CartContext);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [orderCount, setOrderCount] = useState(0);
  const [toast, setToast] = useState(null);

  const cartCount = cart.length;

  // Fetch paid order count
  const fetchOrderCount = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setOrderCount(0);
      return;
    }

    try {
      const result = await getMyOrdersApi({
        Authorization: `Bearer ${token}`
      });

      setOrderCount(result.data.orders.length);

    } catch (error) {
      console.log("Error fetching order count:", error);
    }
  };

  // Check login status and fetch orders
  useEffect(() => {
    const checkLogin = () => {
      const loggedIn = !!localStorage.getItem("token");

      setIsLoggedIn(loggedIn);

      if (loggedIn) {
        fetchOrderCount();
      } else {
        setOrderCount(0);
      }
    };

    checkLogin();

    window.addEventListener("authChanged", checkLogin);

    return () => {
      window.removeEventListener("authChanged", checkLogin);
    };
  }, []);

  // Refresh order count after successful order placement
  useEffect(() => {
    window.addEventListener("ordersUpdated", fetchOrderCount);

    return () => {
      window.removeEventListener("ordersUpdated", fetchOrderCount);
    };
  }, []);

  // Toast notification
  useEffect(() => {
    const showToast = (event) => {
      setToast(event.detail);

      setTimeout(() => {
        setToast(null);
      }, 3000);
    };

    window.addEventListener("showToast", showToast);

    return () => {
      window.removeEventListener("showToast", showToast);
    };
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("authChanged"));
    setIsLoggedIn(false);

    window.dispatchEvent(
      new CustomEvent("showToast", {
        detail: {
          title: "Logout Successful!",
          message: "You have been logged out successfully."
        }
      })
    );
  };

  return (
    <nav className="navbar">
      <h2>ZENOVOR</h2>

      <div className="nav-links">

        <NavLink
          to="/"
          className={({ isActive }) => isActive ? "active-link" : ""}
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) => isActive ? "active-link" : ""}
        >
          Products
        </NavLink>

        {/* Cart */}
        <NavLink
          to="/cart"
          className={({ isActive }) =>
            `${cartCount > 0 ? "cart-filled" : ""} ${isActive ? "active-link" : ""}`
          }
        >
          {cartCount === 0 ? (
            "Cart"
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>

              <span>{cartCount}</span>
            </>
          )}
        </NavLink>

        {/* My Orders */}
        <NavLink
          to="/my-orders"
          className={({ isActive }) =>
            `${orderCount > 0 ? "cart-filled" : ""} ${isActive ? "active-link" : ""}`
          }
        >
          {orderCount === 0 ? (
            "My Orders"
          ) : (
            <>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 7h12l1 14H5L6 7Z" />
                <path d="M9 7a3 3 0 0 1 6 0" />
              </svg>

              <span>{orderCount}</span>
            </>
          )}
        </NavLink>

        {/* Login / Logout */}
        {isLoggedIn ? (
          <button onClick={handleLogout}>Logout</button>
        ) : (
          <NavLink
            to="/login"
            className={({ isActive }) => isActive ? "active-link" : ""}
          >
            Login
          </NavLink>
        )}

      </div>

      {/* Toast */}
      {toast && (
        <div className="toast-message">
          <span>✓</span>
          <div>
            <strong>{toast.title}</strong>
            <p>{toast.message}</p>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
