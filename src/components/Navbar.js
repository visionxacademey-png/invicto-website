import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (

        <nav className="navbar">

            <div className="nav-container">

                <h2 className="logo">INVICTO</h2>

                <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>

                    <li><Link to="/" onClick={closeMenu}>Home</Link></li>
                    <li><Link to="/services" onClick={closeMenu}>Services</Link></li>
                    <li><Link to="/courses" onClick={closeMenu}>Courses</Link></li>
                    <li><Link to="/internships" onClick={closeMenu}>Internships</Link></li>
                    <li><Link to="/about" onClick={closeMenu}>About</Link></li>
                    <li><Link to="/contact" onClick={closeMenu}>Contact</Link></li>



                    

                </ul>

                <div
                    className={`hamburger ${menuOpen ? "active" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                >

                    <span></span>
                    <span></span>
                    <span></span>

                </div>

            </div>

        </nav>

    )
}

export default Navbar