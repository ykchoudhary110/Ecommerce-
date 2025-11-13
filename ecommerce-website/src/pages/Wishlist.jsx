import React from "react";
import { useAuth } from "../context/AuthContext";

function Wishlist() {
  const { wishlist, removeFromWishlist, addToCart } = useAuth();

  if (wishlist.length === 0) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Your Wishlist is Empty ❤️</h2>;
  }

  const moveToBag = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  return (
    <div className="wishlist-page">
      <h1>My Wishlist ❤️</h1>
      <div className="wishlist-grid">
        {wishlist.map((item) => (
          <div key={item.id} className="wishlist-item">
            <img src={item.image} alt={item.title} />
            <div className="wishlist-info">
              <h3>{item.brand}</h3>
              <p>{item.title}</p>
              <p className="price">₹{item.price}</p>
              <div className="wishlist-actions">
                <button className="move-btn" onClick={() => moveToBag(item)}>
                  Move to Bag
                </button>
                <button className="remove-btn" onClick={() => removeFromWishlist(item.id)}>
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .wishlist-page {
          padding: 40px;
        }

        .wishlist-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        .wishlist-item {
          border: 1px solid #eee;
          border-radius: 6px;
          overflow: hidden;
          background: #fff;
          transition: 0.3s ease;
          cursor: pointer;
        }

        .wishlist-item:hover {
          box-shadow: 0px 4px 12px rgba(0,0,0,0.1);
        }

        .wishlist-item img {
          width: 100%;
          height: 250px;
          object-fit: cover;
          border-bottom: 1px solid #eee;
        }

        .wishlist-info {
          padding: 10px;
        }

        .wishlist-info h3 {
          margin: 0;
          font-size: 16px;
          color: #282c3f;
        }

        .wishlist-info p {
          margin: 5px 0;
          font-size: 14px;
          color: #535766;
        }

        .price {
          font-weight: bold;
          font-size: 15px;
          margin: 6px 0;
          color: #282c3f;
        }

        .wishlist-actions {
          display: flex;
          gap: 10px;
        }

        .move-btn {
          flex: 1;
          background: #ff3f6c;
          border: none;
          color: white;
          padding: 8px 12px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
        }

        .remove-btn {
          flex: 1;
          background: #eee;
          border: none;
          color: #282c3f;
          padding: 8px 12px;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
}

export default Wishlist;
