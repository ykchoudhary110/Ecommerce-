import React from "react";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, getTotalPrice } = useCart();

  return (
    <div style={{ padding: "20px" }}>
      <h1>Checkout</h1>
      {cart.map((item) => (
        <div key={item.id}>
          <p>
            {item.name} x {item.quantity} = ₹{item.price * item.quantity}
          </p>
        </div>
      ))}
      <h2>Total Amount: ₹{getTotalPrice()}</h2>
      <button>Place Order</button>
    </div>
  );
}

export default Checkout;
