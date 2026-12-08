import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand"><span className="brand-mark">S</span> ShopEase</Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Shop</NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? "nav-link active cart-nav" : "nav-link cart-nav"}>
            Cart <span className="cart-badge">{cartCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}