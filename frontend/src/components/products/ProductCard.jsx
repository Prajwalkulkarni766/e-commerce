import React, { useState } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ProductCard = ({ product }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { isAuthenticated } = useAuth();

  const addToCart = async () => {
    if (!isAuthenticated) {
      setMessage('Please login to add to cart');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      await API.post('/cart', { 
        productId: product._id, 
        qty: 1 
      });
      setMessage('Added to cart!');
    } catch (error) {
      setMessage('Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="product-card">
      {product.image && (
        <img src={product.image} alt={product.name} />
      )}
      <h3>{product.name}</h3>
      <p className="price">${product.price}</p>
      <button 
        onClick={addToCart} 
        disabled={loading}
        className="add-to-cart-btn"
      >
        {loading ? 'Adding...' : 'Add to Cart'}
      </button>
      {message && <div className="message">{message}</div>}
    </div>
  );
};

export default ProductCard;