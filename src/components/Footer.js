import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-section">
          <h2 className="footer-logo">INVICTO</h2>

          <p>
            INVICTO is a software and cybersecurity company providing
            innovative digital solutions, professional training programs,
            and internship opportunities for future developers.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <Link to="/">Home</Link>
          <Link to="/services">Services</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/internships">Internships</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Services</h3>

          <p>Software Development</p>
          <p>Cybersecurity Solutions</p>
          <p>Web Development</p>
          <p>Mobile App Development</p>
          <p>Cloud Solutions</p>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>

          <p>Email: invictohr@gmail.com</p>
          <p>Phone: +91 90744 50935</p>
          <p>Neeloth Plaza, Wayanad Rd, East Nadakkave, Kozhikode, Kerala 673001
          </p>

          <div className="social-icons">
            <FaFacebook />
            <FaInstagram />
            <FaLinkedin />
            <FaGithub />
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <p>© 2026 INVICTO. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;