import { useNavigate } from "react-router-dom";

import "./Home.css";

function Home() {

  const navigate = useNavigate();

  return (
<div className="home-page">

      {/* Hero Section */}
<section className="hero-section">
<div className="hero-content">
<p className="hero-subtitle">WELCOME TO SHOPEASE</p>
<h1>

            Shop Smart.
<br />

            Live Better.
</h1>
<p className="hero-description">

            Discover quality products, great prices, and a seamless shopping

            experience — all in one place.
</p>
<button

            className="hero-button"

            onClick={() => navigate("/products")}
>

            Shop Now
</button>
</div>
<div className="hero-card">
<span>NEW</span>
<h2>Discover Your<br />Next Favorite</h2>
<p>Explore our latest collection.</p>
</div>
</section>

      {/* Categories Section */}
<section className="categories-section">
<div className="section-heading">
<p>EXPLORE</p>
<h2>Shop by Category</h2>
</div>
<div className="category-grid">
<div className="category-card">
<div className="category-icon">📱</div>
<h3>Electronics</h3>
<p>Latest gadgets & devices</p>
</div>
<div className="category-card">
<div className="category-icon">💎</div>
<h3>Jewellery</h3>
<p>Elegant pieces for you</p>
</div>
<div className="category-card">
<div className="category-icon">👕</div>
<h3>Men's Fashion</h3>
<p>Style for every occasion</p>
</div>
<div className="category-card">
<div className="category-icon">👗</div>
<h3>Women's Fashion</h3>
<p>Discover your style</p>
</div>
</div>
</section>

      {/* Why ShopEase Section */}
<section className="features-section">
<div className="section-heading">
<p>WHY SHOPEASE</p>
<h2>Everything You Need</h2>
</div>
<div className="features-grid">
<div className="feature-card">
<div className="feature-icon">🚚</div>
<h3>Fast Delivery</h3>
<p>

              Get your orders delivered quickly and safely to your doorstep.
</p>
</div>
<div className="feature-card">
<div className="feature-icon">🔒</div>
<h3>Secure Shopping</h3>
<p>

              Your shopping experience is protected with secure transactions.
</p>
</div>
<div className="feature-card">
<div className="feature-icon">⭐</div>
<h3>Quality Products</h3>
<p>

              Explore carefully selected products at great prices.
</p>
</div>
</div>
</section>

      {/* Call To Action */}
<section className="cta-section">
<h2>Ready to Find Something You Love?</h2>
<p>

          Explore our collection and discover products made for you.
</p>
<button

          className="cta-button"

          onClick={() => navigate("/products")}
>

          Explore Products
</button>
</section>
</div>

  );

}

export default Home;
 