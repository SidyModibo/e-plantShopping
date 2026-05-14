import CartItem from "./CartItem";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../features/cart/CartSlice";

function CartPage({ setCurrentPage }) {
  const dispatch = useDispatch();
  const { items, totalQuantity, totalAmount } = useSelector((state) => state.cart);
  
  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty 🌱</h2>
        <p>Looks like you haven't added any plants to your cart yet.</p>
        <button 
          className="continue-shopping-btn"
          onClick={() => setCurrentPage('products')}
        >
          Continue Shopping
        </button>
      </div>
    );
  }
  
  return (
    <div className="cart-page">
      <h1 className="cart-title">Your Shopping Cart</h1>
      <div className="cart-items-list">
        {items.map(item => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <div className="cart-summary">
        <h3>Order Summary</h3>
        <div className="summary-details">
          <p>Total Items: {totalQuantity}</p>
          <p className="total-amount">Total: ${totalAmount.toFixed(2)}</p>
        </div>
        <div className="cart-actions">
          <button 
            className="continue-shopping-btn"
            onClick={() => setCurrentPage('products')}
          >
            Continue Shopping
          </button>
          <button 
            className="checkout-btn"
            onClick={() => alert('Thank you for your purchase! 🌿')}
          >
            Checkout
          </button>
          <button 
            className="clear-cart-btn"
            onClick={() => dispatch(clearCart())}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;