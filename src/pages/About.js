import React from "react";

function About() {
  return (
    <div className="about-container">
      {/* About Hero Section */}
      <section className="about-hero">
        <div className="about-hero-content">
          <h1>Our Story</h1>
          <p>Crafting beautiful memories since 2015</p>
        </div>
        <div className="flower-decorations">
          <span className="flower flower-1">🌸</span>
          <span className="flower flower-2">🌷</span>
          <span className="flower flower-3">🌺</span>
          <span className="flower flower-4">🌹</span>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="about-story">
        <div className="story-content">
          <h2>The Beginning of Petal & Bloom</h2>
          <p>
            Founded in 2015, Petal & Bloom began as a small family-run flower shop with a simple 
            mission: to bring the beauty of nature into every home and celebration. What started 
            as a modest corner shop has blossomed into one of the most beloved floral destinations 
            in the region.
          </p>
          <p>
            Our founder, Elena Martinez, always believed that flowers have the power to convey 
            emotions that words sometimes cannot express. This belief continues to drive everything 
            we do at Petal & Bloom today.
          </p>
        </div>
        <div className="story-image">
          <div className="image-placeholder">🏪</div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="about-mission">
        <div className="mission-content">
          <h2>Our Mission</h2>
          <p>
            At Petal & Bloom, we are dedicated to creating stunning floral arrangements that 
            celebrate life's most precious moments. Whether it's a wedding, anniversary, birthday, 
            or just because, we believe every occasion deserves the touch of nature's beauty.
          </p>
          <div className="mission-values">
            <div className="value-card">
              <span className="value-icon">💝</span>
              <h3>Passion</h3>
              <p>We pour our hearts into every arrangement</p>
            </div>
            <div className="value-card">
              <span className="value-icon">🌿</span>
              <h3>Quality</h3>
              <p>Only the freshest, finest flowers make the cut</p>
            </div>
            <div className="value-card">
              <span className="value-icon">🎨</span>
              <h3>Creativity</h3>
              <p>Unique designs that reflect your vision</p>
            </div>
            <div className="value-card">
              <span className="value-icon">🤝</span>
              <h3>Service</h3>
              <p>Exceptional customer care is our priority</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="about-team">
        <h2>Meet Our Florists</h2>
        <p className="team-intro">The talented artists behind your beautiful arrangements</p>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-image">👤</div>
            <h3>Elena Martinez</h3>
            <p className="team-role">Founder & Lead Florist</p>
            <p className="team-bio">With over 15 years of experience, Elena brings artistic vision and passion to every bouquet.</p>
          </div>
          <div className="team-card">
            <div className="team-image">👤</div>
            <h3>James Chen</h3>
            <p className="team-role">Senior Floral Designer</p>
            <p className="team-bio">James specializes in wedding arrangements and has created magic for over 500 couples.</p>
          </div>
          <div className="team-card">
            <div className="team-image">👤</div>
            <h3>Sarah Williams</h3>
            <p className="team-role">Event Coordinator</p>
            <p className="team-bio">Sarah ensures every event receives personalized attention and flawless execution.</p>
          </div>
          <div className="team-card">
            <div className="team-image">👤</div>
            <h3>Michael Torres</h3>
            <p className="team-role">Delivery Specialist</p>
            <p className="team-bio">Michael guarantees your flowers arrive fresh and on time, every single time.</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="about-why-choose">
        <h2>Why Choose Petal & Bloom?</h2>
        <div className="why-choose-grid">
          <div className="why-choose-card">
            <div className="choose-number">01</div>
            <h3>Freshness Guaranteed</h3>
            <p>We source our flowers daily from local farms and certified suppliers to ensure maximum freshness and longevity.</p>
          </div>
          <div className="why-choose-card">
            <div className="choose-number">02</div>
            <h3>Custom Designs</h3>
            <p>Every arrangement is uniquely crafted to match your vision and the specific occasion you're celebrating.</p>
          </div>
          <div className="why-choose-card">
            <div className="choose-number">03</div>
            <h3>Same-Day Delivery</h3>
            <p>Order before 12 noon and receive your beautiful bouquet the same day, anywhere in the city.</p>
          </div>
          <div className="why-choose-card">
            <div className="choose-number">04</div>
            <h3>Satisfaction Promise</h3>
            <p>If you're not completely satisfied with your order, we'll make it right or provide a full refund.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">5000+</div>
            <div className="stat-label">Happy Customers</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">800+</div>
            <div className="stat-label">Weddings Decorated</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">9</div>
            <div className="stat-label">Years of Excellence</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">Flower Varieties</div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="about-cta">
        <h2>Ready to Create Something Beautiful?</h2>
        <p>Let's bring your floral vision to life. Contact us today for a free consultation!</p>
        <a href="/services" className="cta-button">Explore Our Services</a>
      </section>

      {/* Footer */}
      <footer>
        <p>Petal & Bloom Flower Shop | Bringing Beauty to Your Doorstep</p>
      </footer>
    </div>
  );
}

export default About;
