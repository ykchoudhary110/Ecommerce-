import React from "react";
import { useNavigate } from "react-router-dom";

function Success() {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/"); // Navigate back to homepage
  };

  return (
    <div className="success-page">
      <div className="success-card">
        <h1>🎉 Payment Successful!</h1>
        <p>Thank you for your purchase. Your order has been placed successfully.</p>
        <button onClick={handleGoHome}>Back to Home</button>
      </div>

      <style>{`
        .success-page {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 80vh;
          background: #f9f9f9;
          padding: 20px;
        }

        .success-card {
          text-align: center;
          background: #fff;
          padding: 40px 30px;
          border-radius: 10px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }

        .success-card h1 {
          color: #4BB543;
          margin-bottom: 20px;
        }

        .success-card p {
          font-size: 16px;
          color: #333;
          margin-bottom: 30px;
        }

        .success-card button {
          background-color: #ff3f6c;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 6px;
          cursor: pointer;
          font-size: 16px;
          transition: background 0.3s ease;
        }

        .success-card button:hover {
          background-color: #e6365a;
        }
      `}</style>
    </div>
  );
}

export default Success;
