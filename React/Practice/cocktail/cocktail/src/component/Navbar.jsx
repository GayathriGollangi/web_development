import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <h2>Cocktail Project</h2>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/newsletter">NewsLetter</NavLink>
      </nav>
      <Outlet />
    </header>
  );
};

export default Navbar;
