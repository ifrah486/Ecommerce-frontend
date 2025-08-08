import React from "react";
import logo from "../data/images/logo.png"; // KUTTO logo
import insta1 from "../data/images/insta1.png"; // Instagram images
import insta2 from "../data/images/insta2.png";
import insta3 from "../data/images/insta3.png";
import insta4 from "../data/images/insta4.png";
import insta5 from "../data/images/insta5.png";
import insta6 from "../data/images/insta6.png";
import footerBg from "../data/images/footer_bg.jpg"; // Background image

export const Footer = () => {
  return (
    <footer className="footer-container" style={{ backgroundImage: `url(${footerBg})` }}>
      <div className="footer-section">
        {/* Left Section (Logo, Description, Call) */}
        <img src={logo} alt="KUTTO" className="footer-logo" />
        <p className="footer-text">
          The best overall dog DNA test Embark Breed & Health Kit (view at Chewy) which provides overall dog you.
        </p>
        <div className="footer-call">
          <span className="footer-call-icon">📞</span>
          <span className="footer-call-text">747-800-9880</span>
        </div>
        <p className="footer-call-now">CALL NOW</p>
        <div className="footer-socials">
          <span>🐦</span> {/* Twitter */}
          <span>📘</span> {/* Facebook */}
          <span>▶️</span> {/* YouTube */}
          <span>🔗</span> {/* LinkedIn */}
        </div>
      </div>

      {/* Our Policies */}
      <div className="footer-section">
        <h3 className="footer-title">Our Policies</h3>
        <ul className="footer-list">
          <li>Privacy Policy</li>
          <li>Terms and Conditions</li>
          <li>Editorial Policy</li>
          <li>Return Policy</li>
          <li>IP Policy</li>
          <li>Grievance Redressal Policy</li>
          <li>Our Conditions</li>
        </ul>
      </div>

      {/* Our Services */}
      <div className="footer-section">
        <h3 className="footer-title">Our Services</h3>
        <ul className="footer-list">
          <li>Our Breeder</li>
          <li>Our Adoption</li>
          <li>Editorial Policy</li>
          <li>Return Policy</li>
          <li>Grievance Policy</li>
          <li>Redressal Policy</li>
          <li>Contact Us</li>
        </ul>
      </div>

      {/* Instagram Images */}
      <div className="footer-section">
        <h3 className="footer-title">Instagram</h3>
        <div className="footer-instagram">
          <img src={insta1} alt="dog1" />
          <img src={insta2} alt="dog2" />
          <img src={insta3} alt="dog3" />
          <img src={insta4} alt="dog4" />
          <img src={insta5} alt="dog5" />
          <img src={insta6} alt="dog6" />
        </div>
      </div>
    </footer>
  );
};
