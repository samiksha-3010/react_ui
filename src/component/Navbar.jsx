import React, { useState, useEffect } from "react";
import logo from "../assets/images/logo02.png";

// import "../component/style/navbar.css";
import "../assets/style/navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollDir, setScrollDir] = useState("nav-down");

  // Handle scroll up/down effect
useEffect(() => {
  let lastScrollY = window.pageYOffset;

  const handleScroll = () => {
    if (window.innerWidth >= 992) {
      // Desktop: always show navbar
      setScrollDir("nav-down");
      return;
    }

    const currentScrollY = window.pageYOffset;
    if (currentScrollY > lastScrollY && currentScrollY > 50) {
      setScrollDir("nav-up");
    } else {
      setScrollDir("nav-down");
    }
    lastScrollY = currentScrollY;
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <header id="header" className={scrollDir}>
      <div className="container-fluid position-relative">
        <nav className="navbar">
          <div className="navbar-container container-fluid">
            {/* Desktop logo */}
            <a
              href="/bellevue_react/"
              className="d-none d-xl-block"
              style={{ width: "10%" }}
            >
              <img src={logo} alt="Rustomjee Belle Vue Logo" className="w-100" />
            </a>

            {/* Mobile logo */}
            <div className="logo d-block d-xl-none">
              <a href="/bellevue_react/">
                <img src={logo} alt="Logo" style={{ width: "100%" }} />
              </a>
            </div>

            {/* Hamburger */}
            <input
              type="checkbox"
              checked={menuOpen}
              onChange={() => setMenuOpen(!menuOpen)}
            />
            <div className="hamburger-lines">
              <span className={`line line1 ${menuOpen ? "active" : ""}`}></span>
              <span className={`line line2 ${menuOpen ? "active" : ""}`}></span>
              <span className={`line line3 ${menuOpen ? "active" : ""}`}></span>
            </div>

            <ul className={`menu-items ${menuOpen ? "open" : ""}`}>
  <li>
    <a href="#whykasara" data-text="WHY KASARA" onClick={() => setMenuOpen(false)}>
      <span>WHY KASARA</span>
    </a>
  </li>
  <li>
    <a href="#highlights" data-text="HIGHLIGHTS" onClick={() => setMenuOpen(false)}>
      <span>HIGHLIGHTS</span>
    </a>
  </li>
  <li>
    <a href="#Aboutbellevue" data-text="ABOUT BELLE VUE" onClick={() => setMenuOpen(false)}>
      <span>ABOUT BELLE VUE</span>
    </a>
  </li>
  <li>
    <a href="#Amenities" data-text="AMENITIES" onClick={() => setMenuOpen(false)}>
      <span>AMENITIES</span>
    </a>
  </li>
  <li>
    <a href="#location" data-text="LOCATION" onClick={() => setMenuOpen(false)}>
      <span>LOCATION</span>
    </a>
  </li>
  <li>
    <a href="#ContactUs" data-text="CONTACT US" onClick={() => setMenuOpen(false)}>
      <span>CONTACT US</span>
    </a>
  </li>
 {/* <li className="d-none d-xl-block">
    <a data-text="ENQUIRE NOW" onClick={() => setMenuOpen(false)}>
      <span>ENQUIRE NOW</span>
    </a>
  </li> */}
</ul>


            {/* Right buttons (Desktop) */}
            <div className="NavRight d-lg-block d-none">
              <div style={{ overflow: "hidden" }}>
                <div className="buttonshine">
                 <a
  className="EnquireNow"
  data-bs-toggle="modal"
  data-bs-target="#enqueryFormPopup"
>
  Enquire Now
</a>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
