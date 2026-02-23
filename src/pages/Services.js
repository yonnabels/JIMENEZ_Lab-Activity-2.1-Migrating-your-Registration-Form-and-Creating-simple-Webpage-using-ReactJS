import React from "react";
import { Link } from "react-router-dom";

function Services() {
  const services = [
    {
      icon: "💒",
      title: "Wedding Florals",
      description: "Make your special day unforgettable with stunning bridal bouquets, ceremony arrangements, and reception decorations tailored to your wedding theme.",
      price: "Starting at Php 5,000",
      features: ["Bridal Bouquets", "Bridesmaid Bouquets", "Ceremony Arch", "Reception Centerpieces", "Cake Flowers"]
    },
    {
      icon: "🎉",
      title: "Event Decorations",
      description: "Transform any venue into a magical space with our professional event florals for corporate events, galas, and private celebrations.",
      price: "Starting at Php 3,000",
      features: ["Corporate Events", "Birthday Parties", "Baby Showers", "Anniversary Celebrations", "Themed Events"]
    },
    {
      icon: "🕯️",
      title: "Sympathy & Funeral",
      description: "Express your condolences with tasteful arrangements that honor and commemorate your loved ones with dignity and respect.",
      price: "Starting at Php 2,500",
      features: ["Funeral Wreaths", "Sprays & Baskets", "Casket Flowers", "Memorial Arrangements", "Condolence Bouquets"]
    },
    {
      icon: "🎂",
      title: "Birthday & Celebrations",
      description: "Celebrate another year of life with vibrant, joyful floral arrangements that match the birthday person's personality.",
      price: "Starting at Php 800",
      features: ["Birthday Bouquets", "Gift Arrangements", "Party Centerpieces", "Themed Designs", "Balloon Flowers"]
    },
    {
      icon: "🏢",
      title: "Corporate Events",
      description: "Elevate your business events with professional floral arrangements that create lasting impressions on clients and employees.",
      price: "Starting at Php 4,000",
      features: ["Office Decorations", "Conference Flowers", "Hotel Arrangements", "Restaurant Florals", "Retail Displays"]
    },
    {
      icon: "💐",
      title: "Custom Bouquets",
      description: "Work with our expert florists to create a one-of-a-kind arrangement that perfectly captures your vision and sentiment.",
      price: "Starting at Php 500",
      features: ["Personal Consultations", "Custom Designs", "Special Requests", "Subscription Service", "Gift Wrapping"]
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Browse & Choose",
      description: "Explore our wide range of services and floral arrangements to find what speaks to you.",
      icon: "🔍"
    },
    {
      number: "02",
      title: "Consultation",
      description: "Contact us to discuss your vision, preferences, and any specific requirements for your order.",
      icon: "💬"
    },
    {
      number: "03",
      title: "Custom Design",
      description: "Our florists will craft a personalized arrangement that exceeds your expectations.",
      icon: "🎨"
    },
    {
      number: "04",
      title: "Delivery",
      description: "Receive your beautiful blooms delivered fresh to your doorstep on your chosen date.",
      icon: "🚚"
    }
  ];

  return (
    <div className="services-container">
      {/* Services Hero Section */}
      <section className="services-hero">
        <div className="services-hero-content">
          <h1>Our Services</h1>
          <p>Professional floral services for every occasion</p>
        </div>
        <div className="flower-decorations">
          <span className="flower flower-1">💐</span>
          <span className="flower flower-2">🌻</span>
          <span className="flower flower-3">🌺</span>
          <span className="flower flower-4">🌷</span>
        </div>
      </section>

      {/* Services Introduction */}
      <section className="services-intro">
        <h2>Floral Services Tailored to You</h2>
        <p>
          At Petal & Bloom, we believe every moment deserves to be celebrated with the beauty of flowers. 
          From intimate gatherings to grand weddings, our team of talented florists is dedicated to 
          creating stunning arrangements that bring your vision to life.
        </p>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <div className="service-price">{service.price}</div>
              <button className="service-btn">Inquire Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <p className="how-it-works-intro">Ordering your perfect floral arrangement is easy</p>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div className="step-card" key={index}>
              <div className="step-number">{step.number}</div>
              <div className="step-icon">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="special-offers">
        <h2>Special Offers</h2>
        <div className="offers-grid">
          <div className="offer-card">
            <div className="offer-icon">📦</div>
            <h3>Monthly Subscription</h3>
            <p>Enjoy fresh flowers delivered to your home or office every month at a special discounted rate.</p>
            <div className="offer-price">Php 2,500/month</div>
            <button className="offer-btn">Subscribe Now</button>
          </div>
          <div className="offer-card featured">
            <div className="offer-badge">Most Popular</div>
            <div className="offer-icon">💝</div>
            <h3>Wedding Package</h3>
            <p>Complete wedding florals package including bridal bouquet, bridesmaid bouquets, ceremony and reception decorations.</p>
            <div className="offer-price">Php 25,000</div>
            <button className="offer-btn">Get Quote</button>
          </div>
          <div className="offer-card">
            <div className="offer-icon">🎁</div>
            <h3>Gift Cards</h3>
            <p>Give the gift of beauty! Our gift cards can be redeemed for any arrangement or service.</p>
            <div className="offer-price">Available in Php 500, 1000, 2000</div>
            <button className="offer-btn">Purchase</button>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="services-testimonial">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p className="quote">"Petal & Bloom made our wedding day absolutely magical! The arrangements were beyond our dreams. Highly recommend!"</p>
            <p className="author">— Maria & John, Newlyweds</p>
          </div>
          <div className="testimonial-card">
            <p className="quote">"I've been a subscriber for 6 months now, and I look forward to my fresh flowers every month. Absolutely love it!"</p>
            <p className="author">— Patricia L., Subscriber</p>
          </div>
          <div className="testimonial-card">
            <p className="quote">"The team at Petal & Bloom is incredibly talented. They transformed our corporate event into a stunning affair!"</p>
            <p className="author">— Robert K., Event Planner</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="services-faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">
            <h3>How far in advance should I book?</h3>
            <p>For weddings and large events, we recommend booking 2-4 weeks in advance. For smaller orders, 3-5 days is usually sufficient.</p>
          </div>
          <div className="faq-item">
            <h3>Do you offer delivery?</h3>
            <p>Yes! We offer same-day delivery for orders placed before 12 noon. We also provide scheduled delivery for special occasions.</p>
          </div>
          <div className="faq-item">
            <h3>What flowers are in season?</h3>
            <p>Our selection changes with the seasons to ensure the freshest blooms. Contact us for current availability.</p>
          </div>
          <div className="faq-item">
            <h3>Can I customize my order?</h3>
            <p>Absolutely! We love creating custom arrangements. Contact us to discuss your vision and preferences.</p>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="services-cta">
        <h2>Let's Create Something Beautiful Together</h2>
        <p>Ready to bring your floral vision to life? Get in touch with us today!</p>
        <div className="cta-buttons">
          <a href="/register" className="cta-button primary">Contact Us</a>
          <Link to="/" className="cta-button secondary">Back to Home</Link>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>Petal & Bloom Flower Shop | Bringing Beauty to Your Doorstep</p>
      </footer>
    </div>
  );
}

export default Services;
