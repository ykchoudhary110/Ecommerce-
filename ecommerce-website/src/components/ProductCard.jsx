import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProductCard({ product }) {
  const { cart, wishlist, addToCart, removeFromCart, addToWishlist, removeFromWishlist } = useAuth();

  const inCart = cart.find((item) => item.id === product.id);
  const inWishlist = wishlist.find((item) => item.id === product.id);

  return (
    <>
      <div className="product-card">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.title} />
        </Link>

        <div className="product-info">
          <h4>{product.brand}</h4>
          <p className="title">{product.title}</p>
          <p className="price">
            ₹{product.price}{" "}
            <span className="original">₹{product.originalPrice}</span>{" "}
            <span className="discount">{product.discount}% OFF</span>
          </p>

          {/* Add to Cart / Wishlist Buttons */}
          <div className="product-actions">
            {inCart ? (
              <button onClick={() => removeFromCart(product.id)} className="remove-btn">
                Remove from Bag
              </button>
            ) : (
              <button onClick={() => addToCart(product)} className="add-btn">
                Add to Bag
              </button>
            )}

            {inWishlist ? (
              <button onClick={() => removeFromWishlist(product.id)} className="remove-wishlist">
                Remove from Wishlist
              </button>
            ) : (
              <button onClick={() => addToWishlist(product)} className="add-wishlist">
                Add to Wishlist
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .product-card {
          border: 1px solid #eee;
          border-radius: 4px;
          overflow: hidden;
          background: #fff;
          transition: 0.3s ease;
        }

        .product-card img {
          width: 100%;
          height: 250px;
          object-fit: cover;
        }

        .product-info {
          padding: 10px;
        }

        .product-info h4 {
          font-size: 14px;
          color: #535766;
          margin: 0;
        }

        .product-info .title {
          font-size: 13px;
          color: #282c3f;
          margin: 4px 0;
        }

        .product-info .price {
          font-size: 14px;
          font-weight: bold;
          color: #282c3f;
        }

        .product-info .original {
          font-size: 12px;
          text-decoration: line-through;
          color: #7e818c;
          margin-left: 4px;
        }

        .product-info .discount {
          font-size: 12px;
          color: #ff3f6c;
          margin-left: 4px;
        }

        .product-actions {
          display: flex;
          gap: 8px;
          margin-top: 10px;
          flex-wrap: wrap;
        }

        .product-actions button {
          padding: 6px 10px;
          font-size: 12px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        .add-btn {
          background-color: #ff3f6c;
          color: white;
        }

        .remove-btn {
          background-color: #eee;
          color: #333;
        }

        .add-wishlist {
          background-color: #ff69b4;
          color: white;
        }

        .remove-wishlist {
          background-color: #eee;
          color: #333;
        }
      `}</style>
    </>
  );
}

export default ProductCard;
