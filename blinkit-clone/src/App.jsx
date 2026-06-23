import React, { useState } from 'react';
import './index.css';

// 1. Initial Mock Data for Products
const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'Apples',
    price: 80,
    unit: '1 kg',
    image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce'
  },
  {
    id: 2,
    name: 'Milk',
    price: 55,
    unit: '1 litre',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHg3GQ9bTkg-_amWwaf9wwtsJhAS9S0JHEkw&s'
  },
  {
    id: 3,
    name: 'Bru Coffee',
    price: 100,
    unit: '400g',
    image: 'https://cdn.grofers.com/da/cms-assets/cms/product/60da3f90-e52a-40bf-acdd-779b676302f5.jpg'
  },
  {
    id: 4,
    name: 'Potato Chips',
    price: 30,
    unit: '150g',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087'
  }
];

function App() {
  // 2. React States
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState([]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  // 3. Cart Management Functions
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);

  // 4. Filtering Logic for Search Bar
  const filteredProducts = INITIAL_PRODUCTS.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="app-container">
      {/* Header */}
      <header className="navbar">
        <h1 className="logo">blink<span>it</span></h1>
        
        {/* Search Bar Input */}
        <input 
          type="text" 
          placeholder="Search for products (e.g., Milk, Apples)..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        {/* Dynamic Cart Info Panel */}
        <div className="cart-summary-btn">
          🛒 {totalCartItems} Items | ₹{calculateTotal()}
        </div>
        <button className="login-btn">Login</button>
      </header>

      {/* Banner */}
      <section className="banner">
        <h2>Groceries delivered in minutes ⚡</h2>
        <p>Fresh fruits, vegetables & daily essentials</p>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category">🍎 Fruits</div>
          <div className="category">🥦 Vegetables</div>
          <div className="category">🥛 Dairy</div>
          <div className="category">🍞 Bakery</div>
          <div className="category">🍫 Snacks</div>
          <div className="category">🥤 Beverages</div>
        </div>
      </section>

      {/* Products Display Section */}
      <section className="products">
        <h2>Popular Products</h2>
        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                {product.unit && <p>{product.unit}</p>}
                <span>₹{product.price}</span>
                <button onClick={() => addToCart(product)}>Add</button>
              </div>
            ))
          ) : (
            <p className="no-results">No products match your search.</p>
          )}
        </div>
      </section>

      {/* Fixed Sticky Bottom Cart Bar (Triggers Checkout Popup) */}
      {cart.length > 0 && (
        <div className="cart-checkout-bar">
          <div>
            <strong>{totalCartItems} Items</strong> added to cart
          </div>
          <button className="proceed-btn" onClick={() => setIsPopupOpen(true)}>
            Proceed to Pay (₹{calculateTotal()}) ➔
          </button>
        </div>
      )}

      {/* Checkout Modal Popup */}
      {isPopupOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Complete Your Order 🎉</h2>
            <hr />
            <div className="modal-items-list">
              {cart.map((item) => (
                <div key={item.id} className="modal-item-row">
                  <span>{item.name} (x{item.quantity})</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <hr />
            <div className="modal-total">
              <strong>Total Amount:</strong>
              <strong>₹{calculateTotal()}</strong>
            </div>
            <p className="payment-notice">Simulating payment gateway connection...</p>
            <div className="modal-actions">
              <button className="close-modal-btn" onClick={() => setIsPopupOpen(false)}>
                Cancel
              </button>
              <button className="confirm-pay-btn" onClick={() => {
                alert('Payment Successful! Your order will arrive in 10 minutes.');
                setCart([]);
                setIsPopupOpen(false);
              }}>
                Confirm & Pay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer>
        <p>© 2026 Blinket Clone | Grocery Delivered Fast</p>
      </footer>
    </div>
  );
}

export default App;