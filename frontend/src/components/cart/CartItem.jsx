import React from 'react';

const CartItem = ({ item, onRemove, onUpdateQuantity }) => {
  const handleQuantityChange = (change) => {
    const newQty = item.qty + change;
    if (newQty > 0) {
      onUpdateQuantity(item.id, newQty);
    }
  };

  return (
    <div className="cart-item">
      <div className="item-image">
        {item.image && (
          <img src={item.image} alt={item.name} />
        )}
      </div>

      <div className="item-details">
        <h4>{item.name}</h4>
        <p className="price">₹{item.price}</p>
      </div>

      <div className="quantity-controls">
        <button onClick={() => handleQuantityChange(-1)}>-</button>
        <span>{item.qty}</span>
        <button onClick={() => handleQuantityChange(1)}>+</button>
      </div>

      <div className="item-total">
        ₹{(item.price * item.qty).toFixed(2)}
      </div>

      <button 
        onClick={() => onRemove(item.id)}
        className="remove-btn"
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
