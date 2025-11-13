import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { cart, wishlist, setSelectedCategory, searchQuery, setSearchQuery } = useAuth();
  const [localSearch, setLocalSearch] = useState(searchQuery || "");
  const navigate = useNavigate();

  // Debounce effect for search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localSearch);
      navigate("/products");
    }, 300); // 300ms delay
    return () => clearTimeout(timer);
  }, [localSearch]);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setSearchQuery("");      // clear search when switching categories
    setLocalSearch("");
    navigate("/products");
  };

  return (
    <>
      <header className="header">
        <div className="header__logo">
          <Link to="/">MyShop</Link>
        </div>

        <nav className="header__nav">
          <button onClick={() => handleCategoryClick("Men")}>Men</button>
          <button onClick={() => handleCategoryClick("Women")}>Women</button>
          <button onClick={() => handleCategoryClick("Kids")}>Kids</button>
          <button onClick={() => handleCategoryClick("Home & Living")}>Home & Living</button>
          <button onClick={() => handleCategoryClick("Beauty")}>Beauty</button>
        </nav>

        <div className="header__search">
          <input
            type="text"
            placeholder="Search for products, brands and more"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
          />
        </div>

        <div className="header__actions">
          <Link to="/login" className="header__action">
            <span>👤</span>
            <p>Profile</p>
          </Link>

          <Link to="/wishlist" className="header__action">
            <span className="icon-badge">
              ❤️
              {wishlist.length > 0 && <span className="badge">{wishlist.length}</span>}
            </span>
            <p>Wishlist</p>
          </Link>

          <Link to="/cart" className="header__action">
            <span className="icon-badge">
              🛒
              {cart.length > 0 && <span className="badge">{cart.length}</span>}
            </span>
            <p>Bag</p>
          </Link>
        </div>
      </header>

      <style>{`
        .header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 30px;
          border-bottom: 1px solid #e0e0e0;
          background: #fff;
          position: sticky;
          top: 0;
          z-index: 100;
          gap: 20px;
          flex-wrap: wrap; /* wrap for smaller screens */
        }

        .header__logo a {
          font-size: 24px;
          font-weight: bold;
          color: #ff3f6c;
          cursor: pointer;
          text-decoration: none;
        }

        .header__nav {
          display: flex;
          gap: 15px;
          font-size: 14px;
          font-weight: 500;
          flex-wrap: wrap;
        }

        .header__nav button {
          background: none;
          border: none;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          color: #333;
          padding: 6px 10px;
          border-radius: 4px;
          transition: 0.2s;
        }

        .header__nav button:hover {
          background-color: #fce4ec;
          color: #ff3f6c;
        }

        .header__search {
          flex: 1 1 200px; /* flexible width for search bar */
          margin: 0 20px;
        }

        .header__search input {
          width: 100%;
          padding: 8px 12px;
          border: 1px solid #ccc;
          border-radius: 4px;
          font-size: 14px;
        }

        .header__actions {
          display: flex;
          gap: 20px;
          align-items: center;
        }

        .header__action {
          display: flex;
          flex-direction: column;
          align-items: center;
          font-size: 12px;
          cursor: pointer;
          text-decoration: none;
          color: #333;
          position: relative;
        }

        .icon-badge {
          position: relative;
          display: inline-block;
        }

        .badge {
          position: absolute;
          top: -8px;
          right: -10px;
          background: #ff3f6c;
          color: white;
          font-size: 10px;
          font-weight: bold;
          padding: 2px 6px;
          border-radius: 50%;
        }

        @media (max-width: 900px) {
          .header {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }
          .header__search {
            margin: 10px 0;
            width: 100%;
          }
          .header__nav {
            flex-wrap: wrap;
            gap: 10px;
          }
        }
      `}</style>
    </>
  );
}

export default Header;
