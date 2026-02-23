import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>Petal & Bloom</h1>
        <p>Discover the finest handcrafted floral arrangements for every occasion. Let our beautiful flowers speak your heart.</p>
        <Link to="/services" className="cta-button">Explore Our Collection</Link>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="icon">💐</div>
            <h3>Fresh Flowers</h3>
            <p>Sourced daily from local gardens to ensure maximum freshness and longevity.</p>
          </div>
          <div className="feature-card">
            <div className="icon">🎨</div>
            <h3>Custom Designs</h3>
            <p>Our expert florists create unique arrangements tailored to your vision.</p>
          </div>
          <div className="feature-card">
            <div className="icon">🚚</div>
            <h3>Same Day Delivery</h3>
            <p>Quick and careful delivery to bring smiles to your loved ones.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Popular Arrangements</h2>
        <div className="products-grid">
          <div className="product-card">
            <div className="image">🌷</div>
            <div className="info">
              <h3>Spring Tulips</h3>
              <div className="price">Php 800.00</div>
              <button>Order Now</button>
            </div>
          </div>
          <div className="product-card">
            <div className="image">🌹</div>
            <div className="info">
              <h3>Classic Roses</h3>
              <div className="price">Php 600.00</div>
              <button>Order Now</button>
            </div>
          </div>
          <div className="product-card">
            <div className="image">💐</div>
            <div className="info">
              <h3>Mixed Bouquet</h3>
              <div className="price">Php 1000.00</div>
              <button>Order Now</button>
            </div>
          </div>
          <div className="product-card">
            <div className="image">🌻</div>
            <div className="info">
              <h3>Sunflower</h3>
              <div className="price">Php 700.00</div>
              <button>Order Now</button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="testimonial">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-card">
          <p className="quote">"The most beautiful flowers I've ever received! The arrangement was stunning and lasted for weeks. Highly recommend Petal & Bloom for any occasion."</p>
          <p className="author">— Sarah M., Happy Customer</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        
        <p>Petal & Bloom Flower Shop | Bringing Beauty to Your Doorstep</p>
      </footer>
    </div>
  );
}

export default Home;
