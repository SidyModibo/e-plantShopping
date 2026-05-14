import React from "react";
import { useSelector } from "react-redux";

function Navbar({ currentPage, setCurrentPage }) {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  
  return (
    <nav className="navbar">
      <div className="nav-brand" onClick={() => setCurrentPage('landing')}>
        🌿 Paradise Nursery
      </div>
      <ul className="nav-links">
        <li>
          <button 
            className={`nav-btn ${currentPage === 'landing' ? 'active' : ''}`}
            onClick={() => setCurrentPage('landing')}
          >
            Home
          </button>
        </li>
        <li>
          <button 
            className={`nav-btn ${currentPage === 'products' ? 'active' : ''}`}
            onClick={() => setCurrentPage('products')}
          >
            Plants
          </button>
        </li>
        <li>
          <button 
            className={`nav-btn ${currentPage === 'about' ? 'active' : ''}`}
            onClick={() => setCurrentPage('about')}
          >
            About
          </button>
        </li>
        <li>
          <button 
            className={`nav-btn cart-btn ${currentPage === 'cart' ? 'active' : ''}`}
            onClick={() => setCurrentPage('cart')}
          >
            🛒 Cart
            {totalQuantity > 0 && <span className="cart-badge">{totalQuantity}</span>}
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;