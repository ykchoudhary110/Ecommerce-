import React from "react";
import { useAuth } from "../context/AuthContext";

function Cart() {
  const { cart, removeFromCart } = useAuth();

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const discount = Math.floor(subtotal * 0.1); // 10% discount
  const delivery = subtotal > 999 ? 0 : 99; // Free delivery above ₹999
  const totalPrice = subtotal - discount + delivery;

  if (cart.length === 0) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Your Bag is Empty 🛒</h2>;
  }

  const handleCheckout = async () => {
    try {
      // Prepare items for Stripe
      const itemsForStripe = cart.map(item => ({
        title: item.title,
        price: item.price,
        quantity: item.quantity || 1, // default quantity = 1
      }));

      const response = await fetch("http://localhost:5000/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: itemsForStripe }),
      });

      const data = await response.json();
      window.location.href = data.url; // redirect to Stripe checkout
    } catch (error) {
      console.error("Checkout error:", error);
    }
  };

  return (
    <div className="cart-page">
      <h1>Your Bag</h1>
      <div className="cart-container">
        {/* Cart Items */}
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} />
              <div className="cart-info">
                <h3>{item.brand}</h3>
                <p>{item.title}</p>
                <p className="price">₹{item.price}</p>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
        </div>

        {/* Price Details */}
        <div className="cart-summary">
          <h2>PRICE DETAILS</h2>
          <div className="row">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="row">
            <span>Discount</span>
            <span style={{ color: "green" }}>-₹{discount}</span>
          </div>
          <div className="row">
            <span>Delivery Charges</span>
            <span>{delivery === 0 ? "FREE" : `₹${delivery}`}</span>
          </div>
          <hr />
          <div className="row total">
            <span>Total Amount</span>
            <span>₹{totalPrice}</span>
          </div>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      </div>

      <style>{`
        .cart-page { padding: 40px; }
        .cart-container { display: grid; grid-template-columns: 2fr 1fr; gap: 30px; align-items: start; }
        .cart-items { display: flex; flex-direction: column; gap: 20px; }
        .cart-item { display: flex; align-items: center; gap: 20px; border: 1px solid #eee; padding: 15px; border-radius: 6px; background: #fff; }
        .cart-item img { width: 120px; height: 150px; object-fit: cover; border: 1px solid #eee; border-radius: 6px; }
        .cart-info h3 { margin: 0; font-size: 18px; color: #282c3f; }
        .cart-info p { margin: 5px 0; color: #535766; }
        .cart-info .price { font-size: 16px; font-weight: bold; color: #282c3f; }
        .cart-info button { margin-top: 10px; background: #ff3f6c; border: none; color: white; padding: 8px 16px; border-radius: 4px; cursor: pointer; }
        .cart-summary { border: 1px solid #eee; padding: 20px; border-radius: 6px; background: #fff; }
        .cart-summary h2 { margin-bottom: 20px; font-size: 18px; }
        .row { display: flex; justify-content: space-between; margin: 10px 0; font-size: 15px; color: #282c3f; }
        .row.total { font-weight: bold; font-size: 16px; }
        .checkout-btn { width: 100%; margin-top: 20px; background: #ff3f6c; border: none; color: white; padding: 12px 24px; font-size: 16px; border-radius: 4px; cursor: pointer; }
      `}</style>
    </div>
  );
}

export default Cart;
