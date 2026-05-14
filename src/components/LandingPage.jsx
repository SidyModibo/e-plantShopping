import React from "react";

function LandingPage({ setCurrentPage }) {
  return (
    <div className="landing-page">
      <div className="hero-section">
        <h1 className="hero-title">Welcome to Paradise Nursery</h1>
        <p className="hero-subtitle">
          Bring nature into your home with our beautiful collection of house plants
        </p>
        <button 
          className="shop-now-btn"
          onClick={() => setCurrentPage('products')}
        >
          🌱 Shop Now
        </button>
      </div>
      
      <div className="features-section">
        <div className="feature">
          <h3>🌿 Aromatic Plants</h3>
          <p>Fill your home with delightful natural fragrances</p>
        </div>
        <div className="feature">
          <h3>💊 Medicinal Plants</h3>
          <p>Natural remedies for better health and wellness</p>
        </div>
        <div className="feature">
          <h3>🚚 Free Shipping</h3>
          <p>On orders over $50</p>
        </div>
      </div>
      
      <div className="why-shop">
        <h2>Why Shop With Us?</h2>
        <div className="benefits">
          <div className="benefit">
            <span>✓</span>
            <p>Hand-picked healthy plants</p>
          </div>
          <div className="benefit">
            <span>✓</span>
            <p>Secure payment</p>
          </div>
          <div className="benefit">
            <span>✓</span>
            <p>30-day guarantee</p>
          </div>
          <div className="benefit">
            <span>✓</span>
            <p>Expert plant care tips</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;