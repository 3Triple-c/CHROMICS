import React from "react";
import "../css/navbar.css";
const Navbar = () => {
  const scrollToSection = sectionId => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="logo">
          <h1>CHROMICS</h1>
        </div>

        {/* Navigation Links */}
        <div className="nav-links">
          <button onClick={() => scrollToSection("team")}>Team</button>
          <button onClick={() => scrollToSection("community")}>
            Community
          </button>
          <button onClick={() => scrollToSection("whitepaper")}>
            Whitepaper
          </button>
        </div>

        {/* Mobile Menu */}
        {/* <div className="mobile-menu">
          <button aria-label="Open Menu">
            <svg
              className="menu-icon"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 24 24"
              width="24"
              height="24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div> */}
      </div>
    </nav>
  );
};

export default Navbar;
