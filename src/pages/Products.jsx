
import { useState, useEffect } from "react";
import { getAllProductApi } from "../services/allApi";
import "./Products.css";
import ProductCard from "../components/ProductCard";

function Products() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { label: "All Products", value: "All" },
    { label: "T-Shirts", value: "T-Shirts" },
    { label: "Shirts", value: "Shirts" },
    { label: "Jeans", value: "Jeans" },
    { label: "Jackets", value: "Jackets" },
  ];

  const sortOptions = [
    { label: "Price: Low to High", value: "low-to-high" },
    { label: "Price: High to Low", value: "high-to-low" },
  ];

  // Filter Products
  let filteredProducts = allProducts.filter((product) => {
    return category === "All" || product.category === category;
  });

  // Sort Products
  if (sort === "low-to-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sort === "high-to-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const selectedCategory =
    categories.find((item) => item.value === category)?.label;

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const result = await getAllProductApi();
        setAllProducts(result.data);
      } catch (error) {
        console.log("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="products-page">

      {/* Page Heading */}
      <div className="products-header">
        <h1>OUR PRODUCTS</h1>
        <p>Explore our latest men's fashion collection.</p>
      </div>

      {loading ? (

        // Loading State
        <div className="products-message">
          <h2>Loading products...</h2>
        </div>

      ) : allProducts.length === 0 ? (

        // No Products in Database
        <div className="products-message">

          <div className="empty-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 8h14l1 13H4L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
          </div>

          <h2>Nothing Here Yet</h2>
          <p>Our next collection is on its way.</p>

        </div>

      ) : (

        // Products Available in Database
        <>

          {/* Category and Sort Controls */}
          <div className="products-controls">

            {/* Category Dropdown */}
            <div className="custom-dropdown">

              <button
                className="dropdown-button"
                onClick={() => {
                  setCategoryOpen(!categoryOpen);
                  setSortOpen(false);
                }}
              >
                {selectedCategory}
                <span
                  className={`dropdown-arrow ${
                    categoryOpen ? "up" : ""
                  }`}
                ></span>
              </button>

              {categoryOpen && (
                <div className="dropdown-menu">

                  {categories.map((item) => (
                    <div
                      key={item.value}
                      className={`dropdown-option ${
                        category === item.value ? "selected" : ""
                      }`}
                      onClick={() => {
                        setCategory(item.value);
                        setCategoryOpen(false);
                      }}
                    >
                      {item.label}
                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* Sort Dropdown */}
            <div className="custom-dropdown">

              <button
                className="dropdown-button"
                onClick={() => {
                  setSortOpen(!sortOpen);
                  setCategoryOpen(false);
                }}
              >
                Sort By
                <span
                  className={`dropdown-arrow ${
                    sortOpen ? "up" : ""
                  }`}
                ></span>
              </button>

              {sortOpen && (
                <div className="dropdown-menu">

                  {sortOptions.map((item) => (
                    <div
                      key={item.value}
                      className={`dropdown-option ${
                        sort === item.value ? "selected" : ""
                      }`}
                      onClick={() => {
                        setSort(item.value);
                        setSortOpen(false);
                      }}
                    >
                      {item.label}
                    </div>
                  ))}

                </div>
              )}

            </div>

          </div>

          {/* Product List or Category Empty State */}
          {filteredProducts.length === 0 ? (

            <div className="products-message">

              <h2>No Products Found</h2>

              <p>
                We couldn't find any products in this category.
                Try selecting another category.
              </p>

            </div>

          ) : (

            <div className="products-grid">

              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  id={product._id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                />
              ))}

            </div>

          )}

        </>
      )}

    </div>
  );
}

export default Products;
