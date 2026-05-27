import React, { useState } from "react";

import {
  Link,
} from "react-router-dom";

import {
  FaBars,
} from "react-icons/fa";

function Navbar() {

  const [menu, setMenu] = useState(false);

  return (

    <div className="navbar">

      {/* LOGO */}

      <h2 className="logo">
        Kishore Mark
      </h2>

      {/* DESKTOP MENU */}

      <div className="nav-links desktop-menu">

        <Link to="/">
          Home
        </Link>

        <a href="#products">
          Products
        </a>

        <Link to="/contact">
          Contact
        </Link>

      </div>

      {/* HAMBURGER ICON */}

      <div
        className="hamburger"
        onClick={() => setMenu(!menu)}
      >

        <FaBars />

      </div>

      {/* MOBILE MENU */}

      <div
        className={
          menu
            ? "mobile-menu active"
            : "mobile-menu"
        }
      >

        <Link
          to="/"
          onClick={() => setMenu(false)}
        >
          Home
        </Link>

        <a
          href="#products"
          onClick={() => setMenu(false)}
        >
          Products
        </a>

        <Link
          to="/contact"
          onClick={() => setMenu(false)}
        >
          Contact
        </Link>

      </div>

    </div>
  );
}

export default Navbar;