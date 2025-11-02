import React from "react";
import globe from "../image/globe.png";
import "../index.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <img src={globe} alt="Globe Icon" className="nav--icon" />
      <h1 className="nav--title">my travel journal.</h1>
    </nav>
  );
}
