import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { user, login, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login({ name: "User", email }); // mock login
  };

  if (user) {
    return (
      <div className="login-page">
        <div className="login-card">
          <h2>Welcome, {user.name}!</h2>
          <p>{user.email}</p>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>

        <style>{`
          .login-page {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 80vh;
            background: #f5f5f5;
            padding: 20px;
          }
          .login-card {
            background: #fff;
            padding: 40px 30px;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            max-width: 400px;
            width: 100%;
            text-align: center;
          }
          .login-card h2 {
            color: #ff3f6c;
            margin-bottom: 8px;
          }
          .login-card p {
            margin-bottom: 20px;
            color: #555;
          }
          .logout-btn {
            padding: 10px 20px;
            background: #555;
            color: #fff;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            transition: 0.3s;
          }
          .logout-btn:hover {
            background: #333;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Login</h1>
        <form onSubmit={handleSubmit} className="login-form">
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>

      <style>{`
        .login-page {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 80vh;
          background: #f5f5f5;
          padding: 20px;
        }
        .login-card {
          background: #fff;
          padding: 40px 30px;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          max-width: 400px;
          width: 100%;
        }
        .login-card h1 {
          text-align: center;
          color: #ff3f6c;
          margin-bottom: 25px;
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .login-form input {
          padding: 10px 12px;
          border-radius: 6px;
          border: 1px solid #ccc;
          font-size: 14px;
        }
        .login-form button {
          padding: 10px 15px;
          background: #ff3f6c;
          color: #fff;
          font-weight: 500;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: 0.3s;
        }
        .login-form button:hover {
          background: #e6345a;
        }
      `}</style>
    </div>
  );
}

export default Login;
