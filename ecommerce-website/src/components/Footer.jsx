import React from "react";

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer__columns">
          <div>
            <h4>ONLINE SHOPPING</h4>
            <a href="/">Men</a>
            <a href="/">Women</a>
            <a href="/">Kids</a>
            <a href="/">Home & Living</a>
            <a href="/">Beauty</a>
          </div>
          <div>
            <h4>CUSTOMER POLICIES</h4>
            <a href="/">Contact Us</a>
            <a href="/">FAQ</a>
            <a href="/">T&C</a>
            <a href="/">Privacy Policy</a>
          </div>
          <div>
            <h4>USEFUL LINKS</h4>
            <a href="/">Blog</a>
            <a href="/">Careers</a>
            <a href="/">Site Map</a>
          </div>
        </div>
        <p className="footer__copy">
          © {new Date().getFullYear()} MyShop. All rights reserved.
        </p>
      </footer>

      <style>{`
        .footer {
          background: #f9f9f9;
          padding: 30px 50px;
          border-top: 1px solid #ddd;
        }

        .footer__columns {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .footer__columns div {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer__columns h4 {
          font-size: 14px;
          font-weight: bold;
          margin-bottom: 8px;
          color: #282c3f;
        }

        .footer__columns a {
          font-size: 13px;
          color: #555;
          text-decoration: none;
        }

        .footer__columns a:hover {
          text-decoration: underline;
        }

        .footer__copy {
          font-size: 12px;
          text-align: center;
          color: #888;
        }
      `}</style>
    </>
  );
}

export default Footer;
