import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] bg-gradient-to-br from-[#ffe9d6] to-[#602020] text-[#602020]">
      <img src="/images/logo.png" alt="True Cocoa Logo" className="w-24 h-24 mb-4 rounded-full shadow-lg" />
      <h1 className="text-4xl font-bold mb-2 text-white drop-shadow">True Cocoa</h1>
      <p className="text-lg mb-3 text-white font-light">Energy and elegance in every bite</p>
      <Link to="/products" className="bg-[#602020] text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-[#8a3c27] transition">Shop Now</Link>
    </main>
  );
}