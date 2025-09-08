import React from "react";

export default function Checkout() {
  return (
    <section className="max-w-lg mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-[#602020]">Checkout</h2>
      <form className="bg-white rounded-lg shadow p-4">
        <div className="mb-3">
          <label className="block text-sm text-[#602020] mb-1">Name</label>
          <input type="text" className="w-full border rounded px-2 py-1" required />
        </div>
        <div className="mb-3">
          <label className="block text-sm text-[#602020] mb-1">Email</label>
          <input type="email" className="w-full border rounded px-2 py-1" required />
        </div>
        <div className="mb-3">
          <label className="block text-sm text-[#602020] mb-1">Address</label>
          <textarea className="w-full border rounded px-2 py-1" required />
        </div>
        <button className="bg-[#602020] text-white px-4 py-2 rounded hover:bg-[#8a3c27]" type="submit">
          Place Order
        </button>
      </form>
      <p className="mt-4 text-xs text-[#602020]">Payment integration coming soon!</p>
    </section>
  );
}