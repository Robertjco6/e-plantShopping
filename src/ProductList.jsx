import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&h=400&q=70`;
const wiki = (path) => `https://thumb.wikimedia.org/wikipedia/commons/thumb/${path}`;

// Plants grouped into categories (3 categories, 6 unique plants each)
const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: img('photo-1593482892290-f54927ae1bb6'), description: 'Produces oxygen at night, improving air quality.', cost: '$15' },
      { name: 'Spider Plant', image: img('photo-1572688484438-313a6e50c333'), description: 'Filters formaldehyde and xylene from the air.', cost: '$12' },
      { name: 'Peace Lily', image: wiki('b/bd/Spathiphyllum_cochlearispathum_RTBG.jpg/500px-Spathiphyllum_cochlearispathum_RTBG.jpg'), description: 'Removes mold spores and purifies the air.', cost: '$18' },
      { name: 'Chinese Evergreen', image: wiki('3/37/Aglaonema_modestum.jpg/500px-Aglaonema_modestum.jpg'), description: 'Filters benzene and formaldehyde from indoor air.', cost: '$16' },
      { name: 'Heartleaf Philodendron', image: img('photo-1600411833196-7c1f6b1a8b90'), description: 'Heart-shaped leaves that absorb indoor pollutants.', cost: '$14' },
      { name: 'Monstera', image: img('photo-1614594975525-e45190c55d0b'), description: 'Large split leaves that help clean the air.', cost: '$28' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: img('photo-1499002238440-d264edd596ec'), description: 'Calming scent, used in aromatherapy.', cost: '$20' },
      { name: 'Rosemary', image: img('photo-1515586000433-45406d8e6662'), description: 'Invigorating scent, often used in cooking.', cost: '$15' },
      { name: 'Mint', image: img('photo-1628556270448-4d4e4148e1b1'), description: 'Refreshing aroma, used in teas and cooking.', cost: '$12' },
      { name: 'Sweet Basil', image: wiki('2/27/SweetBasilOrThaiBasil0314.JPG/500px-SweetBasilOrThaiBasil0314.JPG'), description: 'Fresh, peppery aroma perfect for your kitchen.', cost: '$10' },
      { name: 'Jasmine', image: wiki('9/91/Jasminum_polyanthum_3.jpg/500px-Jasminum_polyanthum_3.jpg'), description: 'Sweet fragrance, promotes relaxation.', cost: '$18' },
      { name: 'Gardenia', image: wiki('e/e7/Gardenia_jasminoides_flower.jpg/500px-Gardenia_jasminoides_flower.jpg'), description: 'Creamy white flowers with a rich, sweet scent.', cost: '$22' },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      { name: 'ZZ Plant', image: img('photo-1632207691143-643e2a9a9361'), description: 'Thrives in low light and requires minimal watering.', cost: '$25' },
      { name: 'Golden Pothos', image: img('photo-1596724878582-76f1a8fdc24f'), description: 'Tolerates neglect and can grow in various conditions.', cost: '$10' },
      { name: 'Zebra Haworthia', image: img('photo-1509423350716-97f9360b4e09'), description: 'Small striped succulent that needs little water.', cost: '$11' },
      { name: 'Echeveria', image: img('photo-1485955900006-10f4d324d411'), description: 'Rosette-shaped succulent, drought tolerant.', cost: '$9' },
      { name: 'Barrel Cactus', image: img('photo-1459411552884-841db9b3cc2a'), description: 'Needs very little water and lots of sunlight.', cost: '$8' },
      { name: 'Lucky Bamboo', image: img('photo-1567331711402-509c12c41959'), description: 'Grows in water or soil with almost no care.', cost: '$13' },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Total number of items in the cart (shown on the cart icon)
  const calculateTotalQuantity = () => cartItems.reduce((total, item) => total + item.quantity, 0);

  // A plant is "added" while it is in the cart; if it is removed, the button is re-enabled
  const isInCart = (plantName) => cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    if (e) e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      {/* Navbar: shown on both the product listing page and the cart page */}
      <nav className="navbar">
        <a href="#" className="navbar-brand" onClick={handleHomeClick}>
          <span className="logo" role="img" aria-label="logo">🌿</span>
          <div>
            <h3>Paradise Nursery</h3>
            <i>Where Green Meets Serenity</i>
          </div>
        </a>
        <div className="navbar-links">
          <a href="#" onClick={handleHomeClick}>Home</a>
          <a href="#" onClick={handlePlantsClick} className={!showCart ? 'active' : ''}>Plants</a>
          <a href="#" onClick={handleCartClick} className={`cart-link ${showCart ? 'active' : ''}`} aria-label="Cart">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" height="44" width="44">
              <rect width="156" height="156" fill="none"></rect>
              <circle cx="80" cy="216" r="12"></circle>
              <circle cx="184" cy="216" r="12"></circle>
              <path d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
            </svg>
            <span className="cart-count">{calculateTotalQuantity()}</span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((category) => (
            <div key={category.category} className="category-section">
              <h1 className="category-title">{category.category}</h1>
              <div className="product-list">
                {category.plants.map((plant) => {
                  const added = isInCart(plant.name);
                  return (
                    <div className="product-card" key={plant.name}>
                      <img className="product-image" src={plant.image} alt={plant.name} />
                      <div className="product-title">{plant.name}</div>
                      <div className="product-description">{plant.description}</div>
                      <div className="product-cost">{plant.cost}</div>
                      <button
                        className={`product-button ${added ? 'added-to-cart' : ''}`}
                        onClick={() => handleAddToCart(plant)}
                        disabled={added}
                      >
                        {added ? 'Added to Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
