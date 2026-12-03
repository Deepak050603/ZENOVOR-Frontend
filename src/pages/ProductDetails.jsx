
import { useState, useContext, useEffect } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { getProductByIdApi } from "../services/allApi";
import { serverurl } from "../services/serverUrl";
import "./ProductDetails.css";
import { useNavigate } from "react-router-dom";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [selectedImage, setSelectedImage] = useState(0);
  const [openSection, setOpenSection] = useState("");

  const { addToCart } = useContext(CartContext);

  // Fetch Product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const result = await getProductByIdApi(id);
        setProduct(result.data);
      } catch (error) {
        console.log("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return <p>Loading product...</p>;
  }

  const productImage = `${serverurl.replace("/api", "")}/uploads/${product.image}`;

  // Add to Cart
const handleAddToCart = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return;
  }

  const cartProduct = {
    _id: product._id,
    name: product.name,
    price: product.price,
    image: product.image,
    size: size,
    quantity: quantity
  };

  await addToCart(cartProduct);

  setMessage("Product added to cart successfully!");
};

  // Toggle Product Information
  const toggleSection = (section) => {
    setOpenSection(openSection === section ? "" : section);
  };

  return (
    <div className="product-details">
      <div className="product-gallery">
        <div className="main-product-image">
          <img
            key={selectedImage}
            src={productImage}
            alt={product.name}
          />
        </div>

        <div className="product-thumbnails">
          {[0, 1, 2, 3].map((image, index) => (
            <img
              key={index}
              src={productImage}
              alt={`Product view ${index + 1}`}
              className={selectedImage === index ? "active" : ""}
              onClick={() => setSelectedImage(index)}
            />
          ))}
        </div>
      </div>

      <div className="product-info">
        <h1>{product.name}</h1>

        <h2>₹{product.price}</h2>

        <p>{product.description}</p>

        <h4>Select Size</h4>

        <div className="size-options">
          {["S", "M", "L", "XL", "XXL"].map((item) => (
            <button
              key={item}
              className={size === item ? "active" : ""}
              onClick={() => {
                setSize(item);
                setMessage("");
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <h4>Quantity</h4>

        <div className="quantity-control">
          <button
            onClick={() => {
              setQuantity(Math.max(1, quantity - 1));
              setMessage("");
            }}
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            onClick={() => {
              setQuantity(quantity + 1);
              setMessage("");
            }}
          >
            +
          </button>
        </div>

        <button
          className="details-cart-btn"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>

        {message && <p className="success-message">{message}</p>}

        {/* Expandable Product Information */}
        <div className="product-extra-info">

          <div className="info-section">
            <button onClick={() => toggleSection("description")}>
              Product Description
              <span>{openSection === "description" ? "−" : "+"}</span>
            </button>

            {openSection === "description" && (
              <p>{product.description}</p>
            )}
          </div>

          <div className="info-section">
            <button onClick={() => toggleSection("details")}>
              Product Details
              <span>{openSection === "details" ? "−" : "+"}</span>
            </button>

            {openSection === "details" && (
              <ul>
                <li>Product: {product.name}</li>
                <li>Category: {product.category}</li>
                <li>Product Code: {product.productCode}</li>
              </ul>
            )}
          </div>

          <div className="info-section">
            <button onClick={() => toggleSection("care")}>
              Care Instructions
              <span>{openSection === "care" ? "−" : "+"}</span>
            </button>

            {openSection === "care" && (
              <ul>
                <li>Machine wash with similar colors</li>
                <li>Use mild detergent</li>
                <li>Do not bleach</li>
                <li>Dry in shade</li>
                <li>Iron at a moderate temperature</li>
              </ul>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
