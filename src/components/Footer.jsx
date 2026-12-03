
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>ZENOVOR</h2>
          <p>DEFINE YOUR STYLE.</p>
        </div>

        <div className="footer-links">
          <h3>QUICK LINKS</h3>
          <a href="/">Home</a>
          <a href="/products">Products</a>
          <a href="/cart">Cart</a>
        </div>

        <div className="footer-contact">
          <h3>CONTACT</h3>
          <p>Email: support@zenovor.com</p>
          <p>Customer Support</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 ZENOVOR. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
