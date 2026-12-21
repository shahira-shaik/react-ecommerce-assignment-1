import React from "react";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2 className="logo">MyStore</h2>
      <div className="nav-links">
        <span>Home</span>
        <span>Products</span>
        <span>Cart ({cartCount})</span>
      </div>
    </nav>
  );
}
export default Navbar;