import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function CartPage() {
  // For demo purposes, cart is empty
  const [cart] = useState([]);
  return (
    <section className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-[#602020]">Your Cart</h2>
      {cart.length === 0 ? (
        <div>
          <p>Your cart is empty.</p>
          <Link to="/products" className="text-[#602020] underline">Shop chocolates</Link>
        </div>
      ) : (
        <div>
          {/* List cart items and total here */}
          <Link to="/checkout" className="bg-[#602020] text-white px-4 py-2 rounded shadow hover:bg-[#8a3c27]">Checkout</Link>
        </div>
      )}
    </section>
  );
}