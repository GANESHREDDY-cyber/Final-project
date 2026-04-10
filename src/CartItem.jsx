import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity === 1) {
      dispatch(removeItem(item.name));
    } else {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    }
  };

  const handleRemove = (name) => {
    dispatch(removeItem(name));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Thank you for shopping at Paradise Nursery 🌿');
  };

  return (
    <div className="cart-page">
      <h2>Shopping Cart 🛒</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button className="get-started-btn" onClick={onContinueShopping}>
            Browse Plants
          </button>
        </div>
      ) : (
        <>
          {cartItems.map(item => (
            <div className="cart-item" key={item.name}>
              <img src={item.image} alt={item.name} onError={e => { e.target.style.display = 'none'; }} />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>${item.price.toFixed(2)} each</p>
              </div>
              <div className="cart-item-controls">
                <button onClick={() => handleDecrement(item)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleIncrement(item)}>+</button>
              </div>
              <span className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button className="delete-btn" onClick={() => handleRemove(item.name)}>🗑️</button>
            </div>
          ))}

          <div className="cart-summary">
            <p>Total Items: <strong>{totalItems}</strong></p>
            <p>Total Cost: <strong>${totalCost.toFixed(2)}</strong></p>
            <div>
              <button className="continue-btn" onClick={onContinueShopping}>
                Continue Shopping
              </button>
              <button className="checkout-btn" onClick={handleCheckout}>
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartItem;
