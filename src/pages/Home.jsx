import './Home.css'
import ProductCard from '../components/ProductCard'
import CategoryCard from '../components/CategoryCard'

function Home() {
  return (
    <>
      <div className="hero">
        <h1>Define Your Style</h1>
        <p>Discover premium menswear designed for everyday confidence.</p>
        <button>Shop Now</button>
      </div>

      <section className="products">
        <h2>Our Collection</h2>

        <div className="product-list">
         <ProductCard
  name="Black T-Shirt"
  price={799}
  image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
/>

<ProductCard
  name="Classic Shirt"
  price={1299}
  image="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
/>
        </div>
      </section>

      <section className="categories">
  <h2>Shop by Category</h2>

  <div className="category-list">
    <CategoryCard
      name="T-Shirts"
      image="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500"
    />

    <CategoryCard
      name="Shirts"
      image="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500"
    />

    <CategoryCard
      name="Jeans"
      image="https://images.unsplash.com/photo-1542272604-787c3835535d?w=500"
    />

    <CategoryCard
      name="Jackets"
      image="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500"
    />
  </div>
</section>
<section className="promo-banner">
  <div className="promo-content">
    <p className="promo-label">SPECIAL OFFER</p>

    <h2>UPGRADE YOUR STYLE</h2>

    <p>
      Discover premium men's fashion at exclusive prices.
    </p>

    <h3>UP TO 30% OFF</h3>

    <button>Explore Collection</button>
  </div>
</section>
<section className="newsletter">
  <h2>JOIN THE ZENOVOR CLUB</h2>

  <p>
    Subscribe to receive updates on new collections,
    exclusive offers and more.
  </p>

  <div className="newsletter-form">
    <input
      type="email"
      placeholder="Enter your email address"
    />

    <button>Subscribe</button>
  </div>
</section>
    </>
  )
}

export default Home