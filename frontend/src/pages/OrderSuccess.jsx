import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const OrderSuccess = () => {
  const { user } = useAuth();

  return (
    <div className="order-success-container">
      <div className="order-success-card">
        <div className="success-icon">✅</div>
        
        <div className="success-header">
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your purchase, {user?.name}!</p>
        </div>

        <div className="success-details">
          <div className="detail-item">
            <strong>Order Number:</strong>
            <span>#{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
          </div>
          <div className="detail-item">
            <strong>Order Date:</strong>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
          <div className="detail-item">
            <strong>Status:</strong>
            <span className="status-confirmed">Confirmed</span>
          </div>
        </div>

        <div className="success-message">
          <p>Your order has been confirmed and will be shipped soon.</p>
          <p>You will receive a confirmation email shortly.</p>
        </div>

        <div className="success-actions">
          <Link to="/products" className="btn primary">
            Continue Shopping
          </Link>
        </div>

        <div className="support-info">
          <p>Need help? <Link to="/contact">Contact our support team</Link></p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;