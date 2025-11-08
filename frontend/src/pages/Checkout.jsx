import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import AddressForm from '../components/address/AddressForm';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState('');
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCheckoutData();
    }
  }, [isAuthenticated]);

  const fetchCheckoutData = async () => {
    try {
      const [cartResponse, addressesResponse] = await Promise.all([
        API.get('/cart'),
        API.get('/address')
      ]);
      
      setCartItems(cartResponse.data.cartItems);
      setAddresses(addressesResponse.data);
      
      // Select default address if available
      const defaultAddress = addressesResponse.data.find(addr => addr.isDefault);
      if (defaultAddress) {
        setSelectedAddress(defaultAddress._id);
      }
    } catch (error) {
      setError('Failed to load checkout data');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async () => {
    if (!selectedAddress) {
      setError('Please select a delivery address');
      return;
    }

    setCheckoutLoading(true);
    setError('');

    try {
      await API.post('/checkout', { addressId: selectedAddress });
      navigate('/order-success'); // You can create this page
    } catch (error) {
      setError(error.response?.data?.message || 'Checkout failed');
    } finally {
      setCheckoutLoading(false);
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      return total + (item.price * item.qty);
    }, 0);
  };

  if (!isAuthenticated) {
    return <div>Please login to checkout</div>;
  }

  if (loading) return <div>Loading checkout...</div>;

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      
      {error && <div className="error">{error}</div>}

      <div className="checkout-sections">
        <section className="delivery-address">
          <h3>Delivery Address</h3>
          {addresses.length === 0 ? (
            <AddressForm onSuccess={fetchCheckoutData} />
          ) : (
            <div className="address-selection">
              {addresses.map(address => (
                <div key={address._id} className="address-option">
                  <input
                    type="radio"
                    id={address._id}
                    name="address"
                    value={address._id}
                    checked={selectedAddress === address._id}
                    onChange={(e) => setSelectedAddress(e.target.value)}
                  />
                  <label htmlFor={address._id}>
                    <strong>{address.fullName}</strong><br />
                    {address.street}, {address.city}, {address.state} {address.zip}<br />
                    {address.country} | {address.phone}
                    {address.isDefault && <span> (Default)</span>}
                  </label>
                </div>
              ))}
              <AddressForm onSuccess={fetchCheckoutData} />
            </div>
          )}
        </section>

        <section className="order-summary">
          <h3>Order Summary</h3>
          <div className="order-items">
            {cartItems.map(item => (
              <div key={item._id} className="order-item">
                <span>{item.name}</span>
                <span>Qty: {item.qty}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="order-total">
            <strong>Total: ${getTotalPrice().toFixed(2)}</strong>
          </div>
          <button 
            onClick={handleCheckout} 
            disabled={checkoutLoading || cartItems.length === 0}
            className="place-order-btn"
          >
            {checkoutLoading ? 'Placing Order...' : 'Place Order'}
          </button>
        </section>
      </div>
    </div>
  );
};

export default Checkout;