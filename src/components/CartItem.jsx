import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeItem, updateQuantity } from "../features/cart/CartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();
  const { totalAmount } = useSelector((state) => state.cart);
  const totalCost = item.price * item.quantity;
  
  return (
    <div className="cart-item">
      <div className="cart-item-thumbnail">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="cart-item-details">
        <h4 className="cart-item-name">{item.name}</h4>
        <p className="cart-item-price">Unit: ${item.price.toFixed(2)}</p>
        <p className="cart-item-total">Total: ${totalCost.toFixed(2)}</p>
        <p className="cart-overall-total">Cart Total: ${totalAmount.toFixed(2)}</p>
      </div>
      <div className="cart-item-quantity-controls">
        <button 
          className="quantity-btn"
          onClick={() => dispatch(updateQuantity({ id: item.id, change: -1 }))}
        >
          -
        </button>
        <span className="quantity-value">{item.quantity}</span>
        <button 
          className="quantity-btn"
          onClick={() => dispatch(updateQuantity({ id: item.id, change: 1 }))}
        >
          +
        </button>
        <button 
          className="delete-btn"
          onClick={() => dispatch(removeItem(item.id))}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default CartItem;