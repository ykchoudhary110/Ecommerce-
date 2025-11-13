import React from "react";
import ProductCard from "../components/ProductCard";

// Import product images from assets
import menTshirt from "../assets/products/men-shirt1.jpg";
import womenDress from "../assets/products/women-dress1.jpg";
import sneakers from "../assets/products/mens-shoes1.jpg";

const sampleProducts = [
  { id: 1, name: "Men's T-Shirt", price: 499, image: menTshirt },
  { id: 2, name: "Women's Dress", price: 1299, image: womenDress },
  { id: 3, name: "Sneakers", price: 2499, image: sneakers },
];

function Home() {
  return (
    <div style={{ padding: "20px" }}>
      {/* Hero Banner */}
      <div
        style={{
          background: "#f5f5f5",
          textAlign: "center",
          padding: "50px",
          marginBottom: "30px",
          borderRadius: "8px",
        }}
      >
        <h1>Welcome to Myntra Replica 👗👟</h1>
        <p>Shop the latest fashion trends</p>
      </div>

      {/* Featured Products */}
      <h2>Featured Products</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "15px" }}>
        {sampleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;
