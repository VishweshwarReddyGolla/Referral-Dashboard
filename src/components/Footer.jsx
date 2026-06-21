import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <h3>Go Business</h3>
          <p>
            Empowering referrals, partnerships,
            and business growth.
          </p>
        </div>

        <div className="footer-links">
          <Link to="/">Dashboard</Link>
          <Link to="/">About</Link>
          <Link to="/">Privacy Policy</Link>
          <Link to="/">Terms</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Go Business.
        All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;