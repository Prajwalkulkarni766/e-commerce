import React, { useState, useEffect } from 'react';
import API from '../services/api';
import CartItem from '../components/cart/CartItem';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCartItems();
    }
  }, [isAuthenticated]);

  const fetchCartItems = async () => {
    try {
      const response = await API.get('/cart');
      setCartItems(response.data.cartItems);
    } catch (error) {
      setError('Failed to fetch cart items');
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (cartItemId) => {
    try {
      await API.delete(`/cart/${cartItemId}`);
      setCartItems(cartItems.filter(item => item.id !== cartItemId));
    } catch (error) {
      setError('Failed to remove item from cart');
    }
  };

  const updateQuantity = async (cartItemId, newQty) => {
    if (newQty < 1) return;

    try {
      await API.put(`/cart/${cartItemId}`, { qty: newQty });
      setCartItems(cartItems.map(item =>
        item.id === cartItemId ? { ...item, qty: newQty } : item
      ));
    } catch (error) {
      setError('Failed to update quantity');
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + item.price * item.qty, 0);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (!isAuthenticated) {
    return <div>Please login to view your cart</div>;
  }

  if (loading) return <div>Loading cart...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={removeFromCart}
                onUpdateQuantity={updateQuantity}
              />
            ))}
          </div>
          <div className="cart-summary">
            <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
            <button onClick={handleCheckout} className="checkout-btn">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;