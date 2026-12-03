
import { createContext, useState, useEffect } from "react";

import {
  getCartApi,
  addToCartApi,
  updateCartApi,
  removeFromCartApi,
  clearCartApi
} from "../services/allApi";

export const CartContext = createContext();

function CartProvider({ children }) {

  const [cart, setCart] = useState([]);

  // Get Cart from MongoDB
  const fetchCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCart([]);
      return;
    }

    try {
      const result = await getCartApi({
        Authorization: `Bearer ${token}`
      });

      const cartItems = result.data.items.map((item) => ({
        _id: item.productId._id,
        name: item.productId.name,
        price: item.productId.price,
        image: item.productId.image,
        size: item.size,
        quantity: item.quantity
      }));

      setCart(cartItems);

    } catch (error) {
      console.log("Error fetching cart:", error);
    }
  };

  // Fetch cart when website loads or user logs in
  useEffect(() => {
    fetchCart();

    window.addEventListener("authChanged", fetchCart);

    return () => {
      window.removeEventListener("authChanged", fetchCart);
    };
  }, []);

  // Add Product to Cart
  const addToCart = async (product) => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      await addToCartApi(
        {
          productId: product._id,
          size: product.size,
          quantity: product.quantity
        },
        {
          Authorization: `Bearer ${token}`
        }
      );

      await fetchCart();

    } catch (error) {
      console.log("Error adding product to cart:", error);
    }
  };

  // Remove Product from Cart
  const removeFromCart = async (productId, size) => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      await removeFromCartApi(
        {
          productId,
          size
        },
        {
          Authorization: `Bearer ${token}`
        }
      );

      await fetchCart();

    } catch (error) {
      console.log("Error removing product from cart:", error);
    }
  };

  // Update Product Quantity
  const updateQuantity = async (productId, size, newQuantity) => {
    if (newQuantity < 1) return;

    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      await updateCartApi(
        {
          productId,
          size,
          quantity: newQuantity
        },
        {
          Authorization: `Bearer ${token}`
        }
      );

      await fetchCart();

    } catch (error) {
      console.log("Error updating cart:", error);
    }
  };

  // Clear Entire Cart
  const clearCart = async () => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      await clearCartApi({
        Authorization: `Bearer ${token}`
      });

      await fetchCart();

    } catch (error) {
      console.log("Error clearing cart:", error);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;
