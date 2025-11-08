import React, { use, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
  }, [user])

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to Our E-Commerce Store</h1>
        <p>Discover amazing products at great prices</p>

        {isAuthenticated ? (
          <div className="welcome-message">
            <h2>Hello, {user?.name}! 👋</h2>
            <p>Ready to shop? Browse our collection of products.</p>
          </div>
        ) : (
          <div className="auth-cta">
            <p>Please login or register to start shopping</p>
          </div>
        )}

        <div className="cta-buttons">
          <Link to="/products" className="btn primary">
            Browse Products
          </Link>
          {isAuthenticated && (
            <Link to="/cart" className="btn secondary">
              View Cart
            </Link>
          )}
        </div>
      </div>

      <div className="features-section">
        <h2>Why Shop With Us?</h2>
        <div className="features-grid">
          <div className="feature">
            <h3>🚚 Fast Delivery</h3>
            <p>Quick and reliable shipping</p>
          </div>
          <div className="feature">
            <h3>💳 Secure Payment</h3>
            <p>Safe and encrypted transactions</p>
          </div>
          <div className="feature">
            <h3>⭐ Quality Products</h3>
            <p>Curated selection of best items</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;