import { commonApi } from "./commonApi";
import { serverurl } from "./serverUrl";


// Add Product
export const addProductApi = async (reqBody, reqHeader) => {
  return await commonApi("POST", `${serverurl}/products`, reqBody, reqHeader);
};

// Get All Products
export const getAllProductApi = async () => {
  return await commonApi("GET", `${serverurl}/products`, "", "");
};

// Get Single Product
export const getProductByIdApi = async (id) => {
  return await commonApi("GET", `${serverurl}/products/${id}`, "", "");
};

// Update Product
export const updateProductApi = async (id, reqBody, reqHeader) => {
  return await commonApi("PUT", `${serverurl}/products/${id}`, reqBody, reqHeader);
};

// Delete Product
export const deleteProductApi = async (id, reqHeader) => {
  return await commonApi("DELETE", `${serverurl}/products/${id}`, {}, reqHeader);
};

// Register
export const registerApi = async (reqBody) => {
  return await commonApi("POST", `${serverurl}/register`, reqBody, "");
};

// Login
export const loginApi = async (reqBody) => {
  return await commonApi("POST", `${serverurl}/login`, reqBody, "");
};

// Get User Profile
export const getUserProfileApi = async (reqHeader) => {
  return await commonApi("GET", `${serverurl}/profile`, "", reqHeader);
};

// Update User Profile
export const updateUserProfileApi = async (reqBody, reqHeader) => {
  return await commonApi("PUT", `${serverurl}/profile`, reqBody, reqHeader);
};

// Change Password
export const changePasswordApi = async (reqBody, reqHeader) => {
  return await commonApi("PUT", `${serverurl}/change-password`, reqBody, reqHeader);
};


// Add to Cart
export const addToCartApi = async (reqBody, reqHeader) => {
  return await commonApi("POST", `${serverurl}/cart`, reqBody, reqHeader);
};

// Get Cart
export const getCartApi = async (reqHeader) => {
  return await commonApi("GET", `${serverurl}/cart`, "", reqHeader);
};

// Update Cart
export const updateCartApi = async (reqBody, reqHeader) => {
  return await commonApi("PUT", `${serverurl}/cart`, reqBody, reqHeader);
};

// Remove Cart Item
export const removeFromCartApi = async (reqBody, reqHeader) => {
  return await commonApi("DELETE", `${serverurl}/cart`, reqBody, reqHeader);
};

// Clear Cart
export const clearCartApi = async (reqHeader) => {
  return await commonApi("DELETE", `${serverurl}/cart/clear`, {}, reqHeader);
};

// Create Order
export const createOrderApi = async (reqBody, reqHeader) => {
  return await commonApi(
    "POST",
    `${serverurl}/orders`,
    reqBody,
    reqHeader
  );
};

// Create Razorpay Payment Order
export const createRazorpayOrderApi = async (reqBody, reqHeader) => {
  return await commonApi(
    "POST",
    `${serverurl}/orders/create-payment`,
    reqBody,
    reqHeader
  );
};

// Verify Razorpay Payment
export const verifyPaymentApi = async (reqBody, reqHeader) => {
  return await commonApi(
    "POST",
    `${serverurl}/orders/verify-payment`,
    reqBody,
    reqHeader
  );
};

export const getMyOrdersApi = async (reqHeader) => {
  return await commonApi(
    "GET",
    `${serverurl}/my-orders`,
    "",
    reqHeader
  );
};

// Get Single Order Details
export const getOrderDetailsApi = async (id, reqHeader) => {
  return await commonApi(
    "GET",
    `${serverurl}/order-details/${id}`,
    "",
    reqHeader
  );
};