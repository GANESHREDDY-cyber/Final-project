import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './App.css';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const cartItems = useSelector(state => state.cart.items);
  const totalQty = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-logo">🌿 Paradise Nursery</div>
        <div className="navbar-links">
          <button onClick={() => setCurrentPage('landing')}>Home</button>
          <button onClick={() => setCurrentPage('products')}>Plants</button>
          <button className="cart-icon-btn" onClick={() => setCurrentPage('cart')}>
            🛒 Cart <span className="cart-badge">{totalQty}</span>
          </button>
        </div>
      </nav>

      {currentPage === 'landing' && (
        <>
          <div className="landing-page">
            <div className="landing-content">
              <h1>Paradise Nursery</h1>
              <p>
                Bring the beauty of nature into your home. Explore our handpicked collection
                of stunning house plants — sustainably grown and delivered with care.
              </p>
              <button className="get-started-btn" onClick={() => setCurrentPage('products')}>
                Get Started
              </button>
            </div>
          </div>
          <AboutUs />
        </>
      )}

      {currentPage === 'about' && <AboutUs />}
      {currentPage === 'products' && <ProductList onNavigateCart={() => setCurrentPage('cart')} />}
      {currentPage === 'cart' && <CartItem onContinueShopping={() => setCurrentPage('products')} />}

      <footer>
        <p>© 2024 Paradise Nursery. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
