import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-[#602020] text-white p-4 flex justify-between items-center">
      <Link to="/" className="flex items-center space-x-2">
        <img src="/images/logo.png" alt="True Cocoa Logo" className="w-8 h-8 rounded-full" />
        <span className="font-bold text-lg">True Cocoa</span>
      </Link>
      <div className="space-x-4">
        <Link to="/products" className="hover:underline">Shop</Link>
        <Link to="/cart" className="hover:underline">Cart</Link>
        <Link to="/recipe" className="hover:underline">Recipe</Link>
        <Link to="/about" className="hover:underline">Our Story</Link>
        <Link to="/contact" className="hover:underline">Contact</Link>
      </div>
    </nav>
  );
}