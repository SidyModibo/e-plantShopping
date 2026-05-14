import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { plants } from "../data/plants";
import { addItem } from "../features/cart/CartSlice";

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  
  const aromaticPlants = plants.filter(plant => plant.category === 'aromatic');
  const medicinalPlants = plants.filter(plant => plant.category === 'medicinal');
  
  const isInCart = (plantId) => {
    return cartItems.some(item => item.id === plantId);
  };
  
  const PlantCard = ({ plant }) => {
    const alreadyInCart = isInCart(plant.id);
    
    return (
      <div className="plant-card">
        <img src={plant.image} alt={plant.name} className="plant-image" />
        <h3 className="plant-name">{plant.name}</h3>
        <p className="plant-description">{plant.description}</p>
        <p className="plant-price">${plant.price.toFixed(2)}</p>
        <button 
          className={`add-to-cart-btn ${alreadyInCart ? 'disabled' : ''}`}
          onClick={() => !alreadyInCart && dispatch(addItem(plant))}
          disabled={alreadyInCart}
        >
          {alreadyInCart ? 'Added to Cart ✓' : 'Add to Cart 🛒'}
        </button>
      </div>
    );
  };
  
  const PlantSection = ({ title, plants }) => (
    <div className="plant-section">
      <h2 className="section-title">{title}</h2>
      <div className="plants-grid">
        {plants.map(plant => (
          <PlantCard key={plant.id} plant={plant} />
        ))}
      </div>
    </div>
  );
  
  return (
    <div className="product-list">
      <h1 className="page-title">Our Plants</h1>
      <PlantSection title="🌿 Aromatic Plants" plants={aromaticPlants} />
      <PlantSection title="💊 Medicinal Plants" plants={medicinalPlants} />
    </div>
  );
}

export default ProductList;