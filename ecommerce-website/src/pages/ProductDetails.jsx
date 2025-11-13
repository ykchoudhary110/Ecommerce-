import React from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Import product images
import menTshirt from "../assets/products/men-shirt1.jpg";
import jeans from "../assets/products/mens-jeans1.jpg";
import jacket from "../assets/products/mens-jacket1.jpg";
import shoes from "../assets/products/mens-shoes1.jpg";

const products = [
  {
    id: 1,
    brand: "Roadster",
    title: "Men's T-Shirt",
    price: 499,
    originalPrice: 999,
    discount: 50,
    image: menTshirt,
  },
  {
    id: 2,
    brand: "Levi's",
    title: "Men's Jeans",
    price: 999,
    originalPrice: 1999,
    discount: 50,
    image: jeans,
  },
  {
    id: 3,
    brand: "H&M",
    title: "Men's Jacket",
    price: 1999,
    originalPrice: 3999,
    discount: 50,
    image: jacket,
  },
  {
    id: 4,
    brand: "Nike",
    title: "Men's Shoes",
    price: 2499,
    originalPrice: 4999,
    discount: 50,
    image: shoes,
  },
];

function ProductDetails() {
  const { id } = useParams();
  const { addToCart, addToWishlist } = useAuth();

  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Product not found</h2>;
  }

  return (
    <div className="product-details">
      <div className="image-section">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="info-section">
        <h2>{product.brand}</h2>
        <p className="title">{product.title}</p>

        <p className="price">
          ₹{product.price}{" "}
          <span className="original">₹{product.originalPrice}</span>{" "}
          <span className="discount">{product.discount}% OFF</span>
        </p>

        <div className="buttons">
          <button className="add-to-bag" onClick={() => addToCart(product)}>
            Add to Bag
          </button>
          <button className="wishlist" onClick={() => addToWishlist(product)}>
            ❤️ Wishlist
          </button>
        </div>
      </div>

      <style>{`
        .product-details {
          display: flex;
          gap: 40px;
          padding: 40px;
        }

        .image-section img {
          width: 400px;
          height: 500px;
          object-fit: cover;
          border: 1px solid #eee;
          border-radius: 6px;
        }

        .info-section {
          flex: 1;
        }

        .info-section h2 {
          font-size: 24px;
          margin: 0;
          color: #282c3f;
        }

        .info-section .title {
          font-size: 18px;
          margin: 8px 0;
          color: #535766;
        }

        .info-section .price {
          font-size: 20px;
          font-weight: bold;
          color: #282c3f;
          margin: 16px 0;
        }

        .info-section .original {
          font-size: 16px;
          text-decoration: line-through;
          color: #7e818c;
          margin-left: 8px;
        }

        .info-section .discount {
          font-size: 16px;
          color: #ff3f6c;
          margin-left: 8px;
        }

        .buttons {
          display: flex;
          gap: 20px;
          margin-top: 20px;
        }

        .add-to-bag {
          background: #ff3f6c;
          border: none;
          color: white;
          padding: 12px 24px;
          font-size: 16px;
          border-radius: 4px;
          cursor: pointer;
        }

        .wishlist {
          background: white;
          border: 1px solid #ccc;
          padding: 12px 24px;
          font-size: 16px;
          border-radius: 4px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}

export default ProductDetails;
